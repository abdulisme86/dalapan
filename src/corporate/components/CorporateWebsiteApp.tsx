import React, { useCallback, useEffect, useState } from 'react';
import { CorporateFooter } from './CorporateFooter';
import { CorporateHeader } from './CorporateHeader';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage, ProductsPage } from '../pages/ProductsPages';
import { ProjectDetailPage, ProjectsPage } from '../pages/ProjectsPages';
import { ResourceDetailPage, ResourcesPage } from '../pages/ResourcesPages';
import { SolutionDetailPage, SolutionsOverviewPage } from '../pages/SolutionsPages';
import { CorporatePageId, SolutionSlug } from '../types/corporate';

interface RouteState {
  page: CorporatePageId;
  slug?: string;
  preselectedCategory?: string;
  preselectedProductName?: string;
}

function parsePathname(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return { page: 'home' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/solutions') return { page: 'solutions' };
  if (clean.startsWith('/solutions/')) {
    return { page: 'solution-detail', slug: clean.replace('/solutions/', '') };
  }
  if (clean === '/products') return { page: 'products' };
  if (clean.startsWith('/products/')) {
    return { page: 'product-detail', slug: clean.replace('/products/', '') };
  }
  if (clean === '/projects') return { page: 'projects' };
  if (clean.startsWith('/projects/')) {
    return { page: 'project-detail', slug: clean.replace('/projects/', '') };
  }
  if (clean === '/resources') return { page: 'resources' };
  if (clean.startsWith('/resources/')) {
    return { page: 'resource-detail', slug: clean.replace('/resources/', '') };
  }
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/quotation') return { page: 'quotation' };
  return { page: 'home' };
}

function toPathname(page: CorporatePageId, slug?: string): string {
  switch (page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'solutions':
      return '/solutions';
    case 'solution-detail':
      return `/solutions/${slug || 'civil-construction'}`;
    case 'products':
      return '/products';
    case 'product-detail':
      return `/products/${slug || ''}`;
    case 'projects':
      return '/projects';
    case 'project-detail':
      return `/projects/${slug || ''}`;
    case 'resources':
      return '/resources';
    case 'resource-detail':
      return `/resources/${slug || ''}`;
    case 'contact':
      return '/contact';
    case 'quotation':
      return '/quotation';
    default:
      return '/';
  }
}

export const CorporateWebsiteApp: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() =>
    parsePathname(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: CorporatePageId, slug?: string) => {
    const nextPath = toPathname(page, page === 'quotation' ? undefined : slug);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }

    setRoute({
      page,
      slug: page === 'quotation' ? undefined : slug,
      preselectedCategory: page === 'quotation' ? slug : undefined,
      preselectedProductName: undefined,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleProductInquiry = useCallback((productName: string) => {
    const nextPath = '/quotation';
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute({
      page: 'quotation',
      preselectedCategory: 'Custom Furniture',
      preselectedProductName: productName,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <CorporateHeader currentPage={route.page} onNavigate={(p) => navigate(p)} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={navigate} onProductInquiry={handleProductInquiry} />
        )}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'solutions' && <SolutionsOverviewPage onNavigate={navigate} />}
        {route.page === 'solution-detail' && (
          <SolutionDetailPage
            slug={(route.slug as SolutionSlug) || 'civil-construction'}
            onNavigate={navigate}
            onProductInquiry={handleProductInquiry}
          />
        )}
        {route.page === 'products' && <ProductsPage onNavigate={navigate} />}
        {route.page === 'product-detail' && (
          <ProductDetailPage slug={route.slug || ''} onNavigate={navigate} />
        )}
        {route.page === 'projects' && <ProjectsPage onNavigate={navigate} />}
        {route.page === 'project-detail' && (
          <ProjectDetailPage slug={route.slug || ''} onNavigate={navigate} />
        )}
        {route.page === 'resources' && <ResourcesPage onNavigate={navigate} />}
        {route.page === 'resource-detail' && (
          <ResourceDetailPage slug={route.slug || ''} onNavigate={navigate} />
        )}
        {(route.page === 'contact' || route.page === 'quotation') && (
          <ContactPage
            initialMode={route.page === 'quotation' ? 'quotation' : 'contact'}
            preselectedCategory={route.preselectedCategory}
            preselectedProductName={route.preselectedProductName}
          />
        )}
      </main>

      <CorporateFooter onNavigate={navigate} />
    </div>
  );
};
