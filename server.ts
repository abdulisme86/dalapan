import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { type DecodedIdToken, getAuth } from 'firebase-admin/auth';

const rootDir = process.cwd();
const firebaseConfigPath = path.join(rootDir, 'firebase-applet-config.json');

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
}

let firebaseConfig: FirebaseAppletConfig = { projectId: '' };
if (fs.existsSync(firebaseConfigPath)) {
  firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8')) as FirebaseAppletConfig;
}

if (!firebaseConfig.projectId || firebaseConfig.projectId === 'remixed-project-id') {
  console.warn('[DALAPAN OS Server] Peringatan: firebase-applet-config.json belum terkonfigurasi.');
}

// Verifies Firebase ID tokens only (no IAM required, works across Starter & Cloud projects)
const adminApp = firebaseConfig.projectId
  ? getApps().length
    ? getApp()
    : initializeApp({ projectId: firebaseConfig.projectId })
  : null;

const adminAuth = adminApp ? getAuth(adminApp) : null;

const DEFAULT_AUTHORIZED_OWNER = 'abd.rohman86@gmail.com';

function getAuthorizedOwnerEmails(): Set<string> {
  const envList = (process.env.AUTHORIZED_OWNER_EMAIL || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (envList.length > 0) {
    return new Set(envList);
  }
  return new Set([DEFAULT_AUTHORIZED_OWNER.toLowerCase()]);
}

interface AuthenticatedRequest extends Request {
  ownerToken?: DecodedIdToken;
}

async function requireAuthorizedOwner(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  if (!adminAuth) {
    res.status(503).json({
      ok: false,
      error: 'Konfigurasi Firebase server belum siap.',
    });
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      ok: false,
      error: 'Akses ditolak: Token otorisasi Bearer tidak ditemukan.',
    });
    return;
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) {
    res.status(401).json({
      ok: false,
      error: 'Akses ditolak: Token sesi kosong.',
    });
    return;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    const provider = decoded.firebase?.sign_in_provider;
    const email = (decoded.email || '').trim().toLowerCase();
    const allowlist = getAuthorizedOwnerEmails();

    if (!decoded.email_verified || provider === 'anonymous' || !email) {
      res.status(403).json({
        ok: false,
        error: 'Akses ditolak: Hanya akun Google terverifikasi yang diizinkan.',
      });
      return;
    }

    if (!allowlist.has(email)) {
      res.status(403).json({
        ok: false,
        error: 'Akses ditolak: Akun ini tidak terdaftar sebagai Owner resmi CV Dalapan Persada.',
      });
      return;
    }

    req.ownerToken = decoded;
    next();
  } catch {
    res.status(401).json({
      ok: false,
      error: 'Sesi autentikasi tidak valid atau telah kedaluwarsa. Silakan masuk ulang.',
    });
  }
}

const ALLOWED_BUSINESS_AREAS = new Set([
  'Civil & Construction',
  'MEP Solutions',
  'Interior & Fit-out',
  'Custom Furniture',
  'Building Materials',
]);

const ALLOWED_PKP_STATUS = new Set(['BELUM_DIATUR', 'NON_PKP', 'PKP']);
const ALLOWED_COMPANY_STATUS = new Set(['ACTIVE', 'DRAFT']);

function isSafeString(val: unknown, maxLen: number): val is string {
  return typeof val === 'string' && val.length <= maxLen;
}

function isSafeLogoUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/assets/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSafeWebsiteUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function getJakartaTimestamp(): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date());
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Public health check for Cloud Run
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'dalapan-os',
      build: 'Build 01 — Foundation & Owner Command Center',
      version: '1.0.0',
      timezone: 'Asia/Jakarta',
      firebaseConfigured: Boolean(firebaseConfig.projectId),
      serverTimeJakarta: getJakartaTimestamp(),
    });
  });

  // Protected Owner verification endpoint
  app.post('/api/auth/verify-owner', requireAuthorizedOwner, (req: AuthenticatedRequest, res) => {
    const token = req.ownerToken!;
    res.json({
      ok: true,
      authorized: true,
      role: 'OWNER',
      uid: token.uid,
      email: token.email,
      displayName: token.name || 'Owner CV Dalapan Persada',
      emailVerified: Boolean(token.email_verified),
      serverTimeJakarta: getJakartaTimestamp(),
    });
  });

  // Protected server-side validation for Business Profile mutations
  app.post('/api/company/validate', requireAuthorizedOwner, (req: AuthenticatedRequest, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Payload profil perusahaan tidak valid.' });
      return;
    }

    const errors: string[] = [];

    if (!isSafeString(body.companyName, 140) || body.companyName.trim().length === 0) {
      errors.push('Nama perusahaan wajib diisi (maksimal 140 karakter).');
    }
    if (!isSafeString(body.businessIdentity, 140) || body.businessIdentity.trim().length === 0) {
      errors.push('Identitas bisnis wajib diisi (maksimal 140 karakter).');
    }
    if (
      !Array.isArray(body.businessAreas) ||
      body.businessAreas.length < 1 ||
      body.businessAreas.length > 5 ||
      !body.businessAreas.every((a) => typeof a === 'string' && ALLOWED_BUSINESS_AREAS.has(a))
    ) {
      errors.push('Bidang usaha harus dipilih antara 1 sampai 5 lini resmi CV Dalapan Persada.');
    }
    if (!isSafeString(body.address, 400)) errors.push('Alamat maksimal 400 karakter.');
    if (!isSafeString(body.city, 100)) errors.push('Kota/Kabupaten maksimal 100 karakter.');
    if (!isSafeString(body.province, 100)) errors.push('Provinsi maksimal 100 karakter.');
    if (!isSafeString(body.postalCode, 20)) errors.push('Kode pos maksimal 20 karakter.');
    if (!isSafeString(body.phone, 40)) errors.push('Nomor telepon maksimal 40 karakter.');
    if (!isSafeString(body.whatsapp, 40)) errors.push('Nomor WhatsApp maksimal 40 karakter.');
    if (!isSafeString(body.businessEmail, 160)) {
      errors.push('Email bisnis maksimal 160 karakter.');
    } else if (
      body.businessEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.businessEmail.trim())
    ) {
      errors.push('Format email bisnis tidak valid.');
    }
    if (!isSafeString(body.website, 200) || !isSafeWebsiteUrl(body.website.trim())) {
      errors.push('Website harus berupa URL http:// atau https:// yang valid.');
    }
    if (!isSafeString(body.description, 2000)) {
      errors.push('Deskripsi perusahaan maksimal 2.000 karakter.');
    }
    if (!isSafeString(body.nibNumber, 64)) errors.push('Nomor NIB maksimal 64 karakter.');
    if (!isSafeString(body.aktaPendirian, 120)) errors.push('Akta pendirian maksimal 120 karakter.');
    if (!isSafeString(body.kbliCodes, 200)) errors.push('Kode KBLI maksimal 200 karakter.');
    if (!isSafeString(body.npwp, 40)) errors.push('NPWP maksimal 40 karakter.');
    if (typeof body.pkpStatus !== 'string' || !ALLOWED_PKP_STATUS.has(body.pkpStatus)) {
      errors.push('Status PKP tidak valid.');
    }
    if (!isSafeString(body.logoUrl, 500) || !isSafeLogoUrl(body.logoUrl.trim())) {
      errors.push('URL logo harus menggunakan HTTPS atau aset internal /assets/.');
    }
    if (typeof body.status !== 'string' || !ALLOWED_COMPANY_STATUS.has(body.status)) {
      errors.push('Status profil perusahaan tidak valid.');
    }

    if (errors.length > 0) {
      res.status(400).json({ ok: false, error: errors[0], errors });
      return;
    }

    res.json({
      ok: true,
      validatedBy: req.ownerToken?.email,
      validatedAtJakarta: getJakartaTimestamp(),
    });
  });

  // Protected server-side validation for System Configuration
  app.post('/api/system/validate', requireAuthorizedOwner, (req: AuthenticatedRequest, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Payload konfigurasi sistem tidak valid.' });
      return;
    }

    const errors: string[] = [];
    if (body.timezone !== 'Asia/Jakarta') {
      errors.push('Zona waktu operasional perusahaan dikunci ke Asia/Jakarta (WIB).');
    }
    if (body.currency !== 'IDR') {
      errors.push('Mata uang utama dikunci ke Indonesian Rupiah (IDR).');
    }
    if (body.dateFormat !== 'DD/MM/YYYY') {
      errors.push('Format tanggal standar perusahaan adalah DD/MM/YYYY.');
    }

    if (errors.length > 0) {
      res.status(400).json({ ok: false, error: errors[0], errors });
      return;
    }

    res.json({
      ok: true,
      validatedBy: req.ownerToken?.email,
      validatedAtJakarta: getJakartaTimestamp(),
    });
  });

  // Protected AI Readiness Endpoint (never leaks GEMINI_API_KEY, clearly reports dev status)
  app.get('/api/ai/status', requireAuthorizedOwner, (_req, res) => {
    const serverKeyConfigured =
      Boolean(process.env.GEMINI_API_KEY) &&
      process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY';
    res.json({
      ok: true,
      assistantName: 'DALAPAN AI Assistant',
      status: 'IN_DEVELOPMENT',
      targetBuild: 'Build 06 — Business Intelligence & Autonomous AI',
      connectedToBusinessData: false,
      serverApiKeyPrepared: serverKeyConfigured,
      message:
        'DALAPAN AI Assistant masih dalam tahap persiapan fondasi. Koneksi analisis data proyek & keuangan akan diaktifkan setelah modul operasional dibangun.',
    });
  });

  // Public DALAPAN AI Catalog Assistant (strictly grounded on public interior & furniture catalog)
  app.post('/api/catalog/assistant', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Payload permintaan asisten katalog tidak valid.' });
      return;
    }

    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 800) {
      res.status(400).json({
        ok: false,
        error: 'Pertanyaan wajib diisi dan maksimal 800 karakter.',
      });
      return;
    }

    const rawProducts = Array.isArray(body.products) ? body.products.slice(0, 40) : [];
    const rawCategories = Array.isArray(body.categories) ? body.categories.slice(0, 12) : [];
    const rawHistory = Array.isArray(body.history) ? body.history.slice(-8) : [];

    if (rawProducts.length === 0) {
      res.status(400).json({
        ok: false,
        error: 'Data katalog publik yang disetujui wajib disertakan.',
      });
      return;
    }

    const allowedSlugs = new Set<string>();
    const sanitizedProducts = rawProducts
      .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
      .map((p) => {
        const slug = typeof p.slug === 'string' ? p.slug.slice(0, 120) : '';
        if (slug) allowedSlugs.add(slug);
        return {
          productId: typeof p.productId === 'string' ? p.productId.slice(0, 40) : '',
          slug,
          productName: typeof p.productName === 'string' ? p.productName.slice(0, 160) : '',
          categoryName: typeof p.categoryName === 'string' ? p.categoryName.slice(0, 100) : '',
          productType: typeof p.productType === 'string' ? p.productType.slice(0, 80) : '',
          productDescription:
            typeof p.productDescription === 'string' ? p.productDescription.slice(0, 500) : '',
          specifications: Array.isArray(p.specifications) ? p.specifications.slice(0, 12) : null,
          dimensions: typeof p.dimensions === 'string' ? p.dimensions.slice(0, 120) : null,
          materials: typeof p.materials === 'string' ? p.materials.slice(0, 180) : null,
          finishingOptions: Array.isArray(p.finishingOptions)
            ? p.finishingOptions.slice(0, 10)
            : null,
          colorOptions: Array.isArray(p.colorOptions) ? p.colorOptions.slice(0, 10) : null,
          styleTag: typeof p.styleTag === 'string' ? p.styleTag.slice(0, 80) : null,
          customizationAvailable: Boolean(p.customizationAvailable),
          customizationOptions:
            typeof p.customizationOptions === 'string' ? p.customizationOptions.slice(0, 260) : null,
          commercialType: typeof p.commercialType === 'string' ? p.commercialType.slice(0, 60) : '',
          availabilityStatus:
            typeof p.availabilityStatus === 'string' ? p.availabilityStatus.slice(0, 60) : '',
        };
      });

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        ok: false,
        error:
          'DALAPAN AI Catalog Assistant belum aktif karena kunci layanan AI server belum dikonfigurasi. Silakan gunakan formulir konsultasi produk di halaman ini.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const conversationHistory = rawHistory
        .filter((h): h is Record<string, unknown> => Boolean(h && typeof h === 'object'))
        .map((h) => {
          const speaker = h.role === 'assistant' ? 'DALAPAN AI Assistant' : 'Visitor';
          const text = typeof h.text === 'string' ? h.text.slice(0, 500) : '';
          return `${speaker}: ${text}`;
        })
        .join('\n');

      const systemInstruction = [
        'You are DALAPAN AI Assistant for DALAPAN INTERIOR & FURNITURE COLLECTION by Dalapan Persada.',
        'Your scope is STRICTLY limited to interior products, furniture, furnishings, decorative lighting, and custom furniture solutions.',
        'Ground EVERY answer ONLY in the provided approved public categories and public product records JSON.',
        'CRITICAL ANTI-FABRICATION RULES:',
        '1. NEVER invent, estimate, or state prices, selling costs, or currency figures.',
        '2. NEVER invent missing dimensions, materials, finishing options, colors, confirmed inventory stock quantities, supplier names, or manufacturing/delivery lead times.',
        '3. Whenever dimensions, specifications, finishingOptions, or colorOptions are null in the catalog JSON, state explicitly that detailed technical information is not available in the sample record ([INFORMATION NOT AVAILABLE]) and must be confirmed via consultation.',
        '4. If a visitor asks about general construction materials (cement, steel, bricks), MEP/HVAC/plumbing, or industrial MRO products, clarify politely that this collection covers exclusively interior & furniture solutions and suggest visiting Dalapan Persada Solutions or submitting a consultation request.',
        '5. Only return slugs inside `recommendedProductSlugs` that exist verbatim in the provided approved catalog records.',
        '6. Respond in the same language as the visitor (English or Indonesian), concisely, professionally, and helpfully.',
        '7. In `suggestedInquirySummary`, prepare a crisp draft requirement note the user can copy directly into the Product Inquiry form (capturing product type, custom needs, or missing info to verify).',
      ].join('\n');

      const promptPayload = [
        'APPROVED PUBLIC CATEGORIES:',
        JSON.stringify(rawCategories),
        '',
        'APPROVED PUBLIC PRODUCTS:',
        JSON.stringify(sanitizedProducts),
        '',
        conversationHistory ? `RECENT CONVERSATION:\n${conversationHistory}\n` : '',
        `CURRENT VISITOR QUESTION:\n${question}`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptPayload,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description:
                  'Helpful, strictly grounded response in the visitor language without invented prices, stock, or missing specs.',
              },
              recommendedProductSlugs: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Matching approved public catalog product slugs from the input list.',
              },
              needsHumanEscalation: {
                type: Type.BOOLEAN,
                description:
                  'True if the user asks for pricing, site measurement, custom engineering, lead times, or non-catalog items.',
              },
              suggestedInquirySummary: {
                type: Type.STRING,
                description: 'Structured summary note ready to prefill a Product Inquiry form.',
              },
            },
            required: [
              'reply',
              'recommendedProductSlugs',
              'needsHumanEscalation',
              'suggestedInquirySummary',
            ],
          },
        },
      });

      const rawText = response.text?.trim() || '';
      if (!rawText) {
        res.status(502).json({
          ok: false,
          error: 'Asisten AI tidak mengembalikan respons yang valid. Silakan coba lagi atau isi formulir konsultasi produk.',
        });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        reply?: unknown;
        recommendedProductSlugs?: unknown;
        needsHumanEscalation?: unknown;
        suggestedInquirySummary?: unknown;
      };

      const cleanSlugs = Array.isArray(parsed.recommendedProductSlugs)
        ? parsed.recommendedProductSlugs
            .filter((s): s is string => typeof s === 'string' && allowedSlugs.has(s))
            .slice(0, 4)
        : [];

      res.json({
        ok: true,
        reply:
          typeof parsed.reply === 'string' && parsed.reply.trim()
            ? parsed.reply.trim()
            : 'Please select an item from the catalog or request a human consultation for verified product details.',
        recommendedProductSlugs: cleanSlugs,
        needsHumanEscalation: Boolean(parsed.needsHumanEscalation),
        suggestedInquirySummary:
          typeof parsed.suggestedInquirySummary === 'string'
            ? parsed.suggestedInquirySummary.trim()
            : '',
      });
    } catch (err) {
      console.error('[DALAPAN AI Catalog Assistant Error]', err);
      res.status(502).json({
        ok: false,
        error:
          'Layanan DALAPAN AI Catalog Assistant sedang mengalami gangguan koneksi. Silakan gunakan formulir konsultasi produk.',
      });
    }
  });

  // Deny unknown /api/* routes explicitly
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint API tidak ditemukan.' });
  });

  // Vite dev middleware vs Production Cloud Run static serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(rootDir, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`[DALAPAN OS] Server berjalan di http://0.0.0.0:${port} (Asia/Jakarta)`);
  });
}

startServer().catch((err) => {
  console.error('[DALAPAN OS] Gagal menjalankan server:', err);
  process.exit(1);
});
