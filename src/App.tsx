/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import type { PublishedContent } from './data/siteKnowledge';
import {
  SiteConfig, LEDInquiry, MaintenanceRequest, PortfolioItem,
  BlogPost, LEDCaseStudy, AdminAlertSettings, AlertNotification
} from './types';
import {
  initialSiteConfig, ledProducts, ledSolutions, ledCaseStudies,
  blogPosts as initialBlogPosts,
  initialAlertSettings
} from './data/mockData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { useApp } from './context/AppContext';
const AILEDStudioArchitect = lazy(() => import('./components/AILEDStudioArchitect').then(m => ({ default: m.AILEDStudioArchitect })));
const LEDDisplayComparisonTool = lazy(() => import('./components/LEDDisplayComparisonTool').then(m => ({ default: m.LEDDisplayComparisonTool })));
const LEDWallCalculator = lazy(() => import('./components/LEDWallCalculator').then(m => ({ default: m.LEDWallCalculator })));
const TechComparisonSection = lazy(() => import('./components/TechComparisonSection').then(m => ({ default: m.TechComparisonSection })));
const LEDModuleGuide = lazy(() => import('./components/LEDModuleGuide').then(m => ({ default: m.LEDModuleGuide })));
const LEDProductCatalog = lazy(() => import('./components/LEDProductCatalog').then(m => ({ default: m.LEDProductCatalog })));
const ControllersEcosystem = lazy(() => import('./components/ControllersEcosystem').then(m => ({ default: m.ControllersEcosystem })));
const LEDSolutionsSection = lazy(() => import('./components/LEDSolutionsSection').then(m => ({ default: m.LEDSolutionsSection })));
const LEDSectorJourneys = lazy(() => import('./components/LEDSectorJourneys').then(m => ({ default: m.LEDSectorJourneys })));
const PixelPitchVisualizer = lazy(() => import('./components/PixelPitchVisualizer').then(m => ({ default: m.PixelPitchVisualizer })));
const LEDWallARVisualizer = lazy(() => import('./components/LEDWallARVisualizer').then(m => ({ default: m.LEDWallARVisualizer })));
const LEDVenueBeforeAfterVisualizer = lazy(() => import('./components/LEDVenueBeforeAfterVisualizer').then(m => ({ default: m.LEDVenueBeforeAfterVisualizer })));
const LEDMaintenancePortal = lazy(() => import('./components/LEDMaintenancePortal').then(m => ({ default: m.LEDMaintenancePortal })));
const LEDCaseStudies = lazy(() => import('./components/LEDCaseStudies').then(m => ({ default: m.LEDCaseStudies })));
const DemaqBlogSection = lazy(() => import('./components/DemaqBlogSection').then(m => ({ default: m.DemaqBlogSection })));
const LEDProformaCurrencyMatrix = lazy(() => import('./components/LEDProformaCurrencyMatrix').then(m => ({ default: m.LEDProformaCurrencyMatrix })));
const LEDRFQSection = lazy(() => import('./components/LEDRFQSection').then(m => ({ default: m.LEDRFQSection })));
const LEDFooter = lazy(() => import('./components/LEDFooter').then(m => ({ default: m.LEDFooter })));
const FloatingChatbot = lazy(() => import('./components/FloatingChatbot').then(m => ({ default: m.FloatingChatbot })));
const LEDClientPortal = lazy(() => import('./components/LEDClientPortal').then(m => ({ default: m.LEDClientPortal })));
const SearchModal = lazy(() => import('./components/SearchModal').then(m => ({ default: m.SearchModal })));
const LEDAdminStudioDrawer = lazy(() => import('./components/LEDAdminStudioDrawer').then(m => ({ default: m.LEDAdminStudioDrawer })));
const LegalComplianceModal = lazy(() => import('./components/LegalComplianceModal').then(m => ({ default: m.LegalComplianceModal })));
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { LegalTab } from './components/LegalComplianceModal';
import { BellRing, X, ArrowRight } from 'lucide-react';
import { isAdminUser } from './lib/adminAccess';
import { DeferredSection, IdleMount } from './components/common/DeferredSection';
import { scrollToSection } from './lib/sectionNavigation';
import { whenIdle } from './lib/idle';
import { safeStorage } from './lib/safeStorage';

// Firebase (~170 KB) is not needed for first paint; load it once the browser is idle.
let firebaseModule: Promise<typeof import('./lib/firebase')> | undefined;
const loadFirebase = () => (firebaseModule ??= whenIdle().then(() => import('./lib/firebase')));

const seededBlogPostIds = new Set(initialBlogPosts.map((post) => post.id));
const seededCaseStudyIds = new Set(ledCaseStudies.map((study) => study.id));

export default function App() {
  // 1. Config State
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = safeStorage.getItem('demaq_led_config_v3');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return initialSiteConfig;
  });

  // 2. Inquiries & RFQs State
  const [inquiries, setInquiries] = useState<LEDInquiry[]>([]);

  // 3. Maintenance Requests State
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([]);

  // Helper to ensure realistic non-person images for legacy cached items
  const migrateImagePath = (imgPath?: string): string => {
    if (!imgPath) return '/src/assets/images/led_hero_curved_stage_realistic_1790852865200.webp';
    if (imgPath.includes('church') || imgPath.includes('sanctuary')) return '/src/assets/images/demaq_sanctuary_worship_1793720829466.webp';
    if (imgPath.includes('boardroom') || imgPath.includes('cob')) return '/src/assets/images/demaq_boardroom_kazanchis_1793720831641.webp';
    if (imgPath.includes('control_room') || imgPath.includes('noc') || imgPath.includes('soc')) return '/src/assets/images/demaq_soc_command_center_1793720831085.webp';
    if (imgPath.includes('concert') || imgPath.includes('staging') || imgPath.includes('arena')) return '/src/assets/images/demaq_concert_millennium_1793720831799.webp';
    if (imgPath.includes('dooh') || imgPath.includes('outdoor') || imgPath.includes('billboard') || imgPath.includes('3d')) return '/src/assets/images/led_outdoor_dooh_bole_1793718498687.webp';
    if (imgPath.includes('virtual') || imgPath.includes('xr') || imgPath.includes('cinema')) return '/src/assets/images/led_virtual_xr_real_1790853110437.webp';
    if (imgPath.includes('flex') || imgPath.includes('retail') || imgPath.includes('curved')) return '/src/assets/images/led_retail_flexible_real_1790853123520.webp';
    return imgPath;
  };

  // 4. Blog Posts CMS State
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const currentSaved = safeStorage.getItem('demaq_blog_posts_v5');
    const saved = currentSaved || safeStorage.getItem('demaq_blog_posts_v4') || safeStorage.getItem('demaq_blog_posts_v3');
    if (saved) {
      try {
        const parsed: BlogPost[] = JSON.parse(saved);
        return parsed.map(p => ({
          ...p,
          ...(!currentSaved && seededBlogPostIds.has(p.id) ? { published: false } : {}),
          image: migrateImagePath(p.image)
        }));
      } catch (e) { /* fallback */ }
    }
    return initialBlogPosts;
  });

  // 5. Case Studies CMS State
  const [caseStudies, setCaseStudies] = useState<LEDCaseStudy[]>(() => {
    const currentSaved = safeStorage.getItem('demaq_case_studies_v5');
    const saved = currentSaved || safeStorage.getItem('demaq_case_studies_v4') || safeStorage.getItem('demaq_case_studies_v3');
    if (saved) {
      try {
        const parsed: LEDCaseStudy[] = JSON.parse(saved);
        return parsed.map(cs => ({
          ...cs,
          ...(!currentSaved && seededCaseStudyIds.has(cs.id) ? { published: false } : {}),
          image: migrateImagePath(cs.image)
        }));
      } catch (e) { /* fallback */ }
    }
    return ledCaseStudies;
  });

  // Published, verified content the chatbot may mention.
  const publishedContent = useMemo<PublishedContent>(() => {
    const isPublic = (item: { published?: boolean; verifiedForPublication?: boolean; automated?: boolean; grounded?: boolean }) =>
      item.published === true && item.verifiedForPublication === true && (!item.automated || item.grounded === true);
    return {
      blogs: blogPosts.filter(isPublic).map(p => ({ title: p.title, excerpt: p.excerpt, category: p.category, date: p.date })),
      caseStudies: caseStudies.filter(isPublic).map(c => ({ projectName: c.projectName, client: c.client, location: c.location, pitch: c.pitch, screenDimensions: c.screenDimensions }))
    };
  }, [blogPosts, caseStudies]);

  // 6. Admin Alert Settings State
  const [alertSettings, setAlertSettings] = useState<AdminAlertSettings>(() => {
    const saved = safeStorage.getItem('demaq_alert_settings_v3');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return initialAlertSettings;
  });

  // 7. Alert Logs State
  const [alertLogs, setAlertLogs] = useState<AlertNotification[]>(() => {
    const saved = safeStorage.getItem('demaq_alert_logs_v4');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [];
  });

  // UI Modals & Active Toast
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<'overview' | 'automation'>('overview');
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    void loadFirebase().then(({ auth, onAuthStateChanged }) => {
      if (!active) return;
      unsubscribe = onAuthStateChanged(auth, user => setIsAdminAuthenticated(isAdminUser(user)));
    }).catch(error => console.warn('Authentication is unavailable:', error));
    return () => { active = false; unsubscribe(); };
  }, []);

  const [prefilledSeries, setPrefilledSeries] = useState<string>('');
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalInitialTab, setLegalInitialTab] = useState<LegalTab>('privacy');
  const [activeToastAlert, setActiveToastAlert] = useState<{
    title: string;
    clientName: string;
    summary: string;
    channel: string;
  } | null>(null);

  const handleOpenLegal = (tab: LegalTab = 'privacy') => {
    setLegalInitialTab(tab);
    setIsLegalOpen(true);
  };

  // Global hotkey Cmd+K or Ctrl+K to open Search Modal & URL Hash for #admin / #portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };

    const checkHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#dashboard' || window.location.search.includes('admin=true')) {
        setIsAdminOpen(true);
      }
      if (window.location.hash === '#portal' || window.location.hash === '#quotes' || window.location.hash === '#tickets' || window.location.search.includes('portal=true')) {
        setIsPortalOpen(true);
      }
    };

    checkHash();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', checkHash);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', checkHash);
    };
  }, []);

  // Persist State to LocalStorage
  useEffect(() => {
    safeStorage.setItem('demaq_led_config_v3', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    safeStorage.setItem('demaq_blog_posts_v5', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      setInquiries([]);
      setMaintenanceRequests([]);
      return;
    }

    let active = true;
    let unsubscribeInquiries = () => {};
    let unsubscribeMaintenance = () => {};
    void loadFirebase().then(({ db, collection, onSnapshot }) => {
      if (!active) return;
      unsubscribeInquiries = onSnapshot(collection(db, 'inquiries'), snapshot => {
        setInquiries(snapshot.docs.map(item => ({ ...item.data(), id: item.id } as LEDInquiry)));
      }, error => console.error('Unable to load Firestore inquiries:', error));
      unsubscribeMaintenance = onSnapshot(collection(db, 'maintenanceRequests'), snapshot => {
        setMaintenanceRequests(snapshot.docs.map(item => ({ ...item.data(), id: item.id } as MaintenanceRequest)));
      }, error => console.error('Unable to load Firestore maintenance requests:', error));
    }).catch(error => console.error('Unable to initialize Firestore inquiries:', error));
    return () => {
      active = false;
      unsubscribeInquiries();
      unsubscribeMaintenance();
    };
  }, [isAdminAuthenticated]);

  useEffect(() => {
    safeStorage.setItem('demaq_case_studies_v5', JSON.stringify(caseStudies));
  }, [caseStudies]);

  useEffect(() => {
    safeStorage.setItem('demaq_alert_settings_v3', JSON.stringify(alertSettings));
  }, [alertSettings]);

  useEffect(() => {
    safeStorage.setItem('demaq_alert_logs_v4', JSON.stringify(alertLogs));
  }, [alertLogs]);

  // Real-time Firestore Sync Listeners
  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    void loadFirebase().then(({ db, collection, onSnapshot, query, where }) => {
      if (!active) return;
      const blogsCollection = collection(db, 'blogs');
      const blogsQuery = isAdminAuthenticated
        ? blogsCollection
        : query(
            blogsCollection,
            where('published', '==', true),
            where('verifiedForPublication', '==', true)
          );
      const unsubBlogs = onSnapshot(blogsQuery, (snap) => {
        if (!snap.empty) {
          const cloudBlogs: BlogPost[] = [];
          snap.forEach((d) => cloudBlogs.push({ id: d.id, ...d.data() } as BlogPost));
          setBlogPosts((prev) => {
            const merged = [...cloudBlogs];
            prev.forEach((p) => {
              if (!merged.some((m) => m.id === p.id)) {
                merged.push(p);
              }
            });
            return merged;
          });
        }
      }, (err) => console.warn('Firestore blogs listener notice:', err));

      const casesCollection = collection(db, 'caseStudies');
      const casesQuery = isAdminAuthenticated
        ? casesCollection
        : query(
            casesCollection,
            where('published', '==', true),
            where('verifiedForPublication', '==', true)
          );
      const unsubCases = onSnapshot(casesQuery, (snap) => {
        if (!snap.empty) {
          const cloudCases: LEDCaseStudy[] = [];
          snap.forEach((d) => cloudCases.push({ id: d.id, ...d.data() } as LEDCaseStudy));
          setCaseStudies((prev) => {
            const merged = [...cloudCases];
            prev.forEach((c) => {
              if (!merged.some((m) => m.id === c.id)) {
                merged.push(c);
              }
            });
            return merged;
          });
        }
      }, (err) => console.warn('Firestore case studies listener notice:', err));

      unsubscribe = () => {
        unsubBlogs();
        unsubCases();
      };
    }).catch(e => console.warn('Firestore listener initialization fallback:', e));
    return () => { active = false; unsubscribe(); };
  }, [isAdminAuthenticated]);

  // Realtime Event Subscriptions Active via Firestore onSnapshot Listeners

  // Trigger Real-Time Proforma Alert Dispatcher
  const dispatchAlert = (inquiry: LEDInquiry) => {
    if (!isAdminAuthenticated) return;
    setActiveToastAlert({
      title: 'New quote request received',
      clientName: `${inquiry.clientName} (${inquiry.phone})`,
      summary: `${inquiry.dimensionsWidthM}m × ${inquiry.dimensionsHeightM}m ${inquiry.pixelPitch}`,
      channel: 'Saved to Firestore'
    });

    // Auto-dismiss toast after 7s
    setTimeout(() => {
      setActiveToastAlert((curr) => (curr?.clientName.includes(inquiry.clientName) ? null : curr));
    }, 7000);
  };

  // Test Alert Trigger Handler for Admin Studio
  const handleTriggerTestAlert = (_channel: 'All' | 'SMS' | 'WhatsApp' | 'Email') => {
    setActiveToastAlert({
      title: 'Notification preview',
      clientName: 'Test alert',
      summary: 'Preview only. No WhatsApp, SMS, or email was sent.',
      channel: 'Preview only'
    });
  };

  const handleNavigate = (sectionId: string) => scrollToSection(sectionId);

  const handleCaptureInquiry = async (data: Omit<LEDInquiry, 'id' | 'timestamp' | 'status'>) => {
    const newInquiry: LEDInquiry = {
      ...data,
      id: `rfq-${crypto.randomUUID()}`,
      email: data.email.trim().toLowerCase(),
      timestamp: new Date().toISOString(),
      status: 'new'
    };

    const { auth, db, doc, setDoc } = await loadFirebase();
    await setDoc(doc(db, 'inquiries', newInquiry.id), {
      ...newInquiry,
      ownerUid: auth.currentUser?.uid ?? null
    });
    setInquiries((prev) => [newInquiry, ...prev]);
    dispatchAlert(newInquiry);
  };

  const handleUpdateInquiryStatus = (id: string, status: LEDInquiry['status']) => {
    void loadFirebase().then(({ db, doc, updateDoc }) => updateDoc(doc(db, 'inquiries', id), { status })).catch((error) => {
      console.error(`Unable to update inquiry ${id}:`, error);
      setActiveToastAlert({
        title: 'Quote update failed',
        clientName: id,
        summary: 'The change was not saved. Check your connection and try again.',
        channel: 'Save failed'
      });
    });
  };

  const handleDeleteInquiry = (id: string) => {
    void loadFirebase().then(({ db, doc, deleteDoc }) => deleteDoc(doc(db, 'inquiries', id))).catch((error) => {
      console.error(`Unable to delete inquiry ${id}:`, error);
      setActiveToastAlert({
        title: 'Quote deletion failed',
        clientName: id,
        summary: 'The record was not deleted. Check your connection and try again.',
        channel: 'Save failed'
      });
    });
  };

  const handleCaptureMaintenanceRequest = async (data: Omit<MaintenanceRequest, 'id' | 'timestamp' | 'status'>) => {
    const newRequest: MaintenanceRequest = {
      ...data,
      id: `MAINT-${crypto.randomUUID()}`,
      email: data.email.trim().toLowerCase(),
      timestamp: new Date().toISOString(),
      status: 'pending_quote'
    };

    const { imageAttachment, ...requestFields } = newRequest;
    const { auth, db, doc, setDoc } = await loadFirebase();
    const firestoreRequest = {
      ...requestFields,
      ...(imageAttachment ? { imageAttachment } : {}),
      ownerUid: auth.currentUser?.uid ?? null
    };
    await setDoc(doc(db, 'maintenanceRequests', newRequest.id), firestoreRequest);
    setMaintenanceRequests((prev) => [newRequest, ...prev]);

    if (isAdminAuthenticated) {
      setActiveToastAlert({
        title: 'Maintenance request received',
        clientName: `${newRequest.clientName} (${newRequest.phone})`,
        summary: `${newRequest.issueType} · ${newRequest.screenLocation} (${newRequest.urgency})`,
        channel: 'Saved to Firestore'
      });
    }
    return newRequest.id;
  };

  const handleUpdateMaintenanceStatus = (id: string, status: MaintenanceRequest['status']) => {
    void loadFirebase().then(({ db, doc, updateDoc }) => updateDoc(doc(db, 'maintenanceRequests', id), { status })).catch((error) => {
      console.error(`Unable to update maintenance request ${id}:`, error);
      setActiveToastAlert({
        title: 'Repair update failed',
        clientName: id,
        summary: 'The change was not saved. Check your connection and try again.',
        channel: 'Save failed'
      });
    });
  };

  const handleDeleteMaintenanceRequest = (id: string) => {
    void loadFirebase().then(({ db, doc, deleteDoc }) => deleteDoc(doc(db, 'maintenanceRequests', id))).catch((error) => {
      console.error(`Unable to delete maintenance request ${id}:`, error);
      setActiveToastAlert({
        title: 'Repair deletion failed',
        clientName: id,
        summary: 'The record was not deleted. Check your connection and try again.',
        channel: 'Save failed'
      });
    });
  };

  // Blog Handlers
  const handleAddBlogPost = (post: BlogPost) => {
    setBlogPosts((prev) => (prev.some((p) => p.id === post.id) ? prev : [post, ...prev]));
  };

  const handleUpdateBlogPost = (updated: BlogPost) => {
    setBlogPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteBlogPost = (id: string) => {
    void loadFirebase().then(({ db, doc, deleteDoc }) => deleteDoc(doc(db, 'blogs', id))).then(() => {
      setBlogPosts((prev) => prev.filter((p) => p.id !== id));
    }).catch((error) => {
      console.error(`Unable to delete blog post ${id}:`, error);
    });
  };

  // Case Studies Handlers
  const handleAddCaseStudy = (study: LEDCaseStudy) => {
    setCaseStudies((prev) => (prev.some((c) => c.id === study.id) ? prev : [study, ...prev]));
  };

  const handleUpdateCaseStudy = (updated: LEDCaseStudy) => {
    setCaseStudies((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleDeleteCaseStudy = (id: string) => {
    void loadFirebase().then(({ db, doc, deleteDoc }) => deleteDoc(doc(db, 'caseStudies', id))).then(() => {
      setCaseStudies((prev) => prev.filter((c) => c.id !== id));
    }).catch((error) => {
      console.error(`Unable to delete case study ${id}:`, error);
    });
  };

  const [calculatorSelection, setCalculatorSelection] = useState<{
    series?: string;
    widthM?: number;
    heightM?: number;
    pitch?: string;
    specId?: string;
  }>();

  const handleSelectForCalculator = (series: string) => {
    setCalculatorSelection({ series });
    handleNavigate('calculator');
  };

  const handleSelectForRFQ = (seriesName: string) => {
    setPrefilledSeries(seriesName);
    handleNavigate('rfq');
  };

  const handleSelectPortfolioForCalc = (portfolio: PortfolioItem) => {
    const dimensions = portfolio.screenSize.match(/(\d+(?:\.\d+)?)\s*m\b[^×]*×\s*(\d+(?:\.\d+)?)\s*m/i);
    const pitch = portfolio.pitch.match(/P\s*\d+(?:\.\d+)?/i)?.[0];
    setCalculatorSelection({
      series: portfolio.pitch,
      widthM: dimensions ? Number(dimensions[1]) : undefined,
      heightM: dimensions ? Number(dimensions[2]) : undefined,
      pitch
    });
    handleNavigate('calculator');
  };

  const handleSelectPortfolioForRFQ = (portfolio: PortfolioItem) => {
    setPrefilledSeries(`${portfolio.title} (${portfolio.pitch})`);
    handleNavigate('rfq');
  };

  const { theme } = useApp();
  const isLight = theme === 'light';

  return (
    <div className={`app-shell isolate min-h-screen flex flex-col font-sans relative overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-100`}>
      {/* Unique Zero-Overhead Cyber LED Pixel Eyes Background Layer */}
      {/* Disabled for performance */}
      {/* <PixelEyesBackground isLight={isLight} /> */}

      {isLight ? (
        <div className="theme-grid-light fixed inset-0 pointer-events-none -z-10" aria-hidden="true" />
      ) : (
        <div className="theme-grid-dark fixed inset-0 pointer-events-none -z-10" aria-hidden="true" />
      )}

      {/* Top Bar with DEMAQ Branding, In-Stock Alert & Navigation */}
      <Header
        config={config}
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenAdmin={() => {
          setAdminInitialTab('overview');
          setIsAdminOpen(true);
        }}
        onOpenAdminAutomation={() => {
          setAdminInitialTab('automation');
          setIsAdminOpen(true);
        }}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1 pt-[112px] sm:pt-[122px] relative z-1">
        {/* Dominant Mobile-First Hero with Embedded Portfolios & Live Specs */}
        <Hero
          config={config}
          onExploreCalculator={() => handleNavigate('calculator')}
          onExploreProducts={() => handleNavigate('products')}
          onSelectPortfolioForCalc={handleSelectPortfolioForCalc}
          onSelectPortfolioForRFQ={handleSelectPortfolioForRFQ}
        />

        {/* 01. DemaQ Display Venue Architect & Screen Planner */}
        <DeferredSection id="ai-architect" minHeight={1380}>
          <AILEDStudioArchitect
            onLoadIntoCalculator={(w, h, pitch) => {
              setCalculatorSelection({ series: pitch, widthM: w, heightM: h, pitch });
              handleNavigate('calculator');
            }}
            onNavigateToRFQ={(details) => {
              setPrefilledSeries(details);
              handleNavigate('rfq');
            }}
          />
        </DeferredSection>

        {/* 02. Interactive Side-by-Side Model Spec Comparison Matrix */}
        <DeferredSection id="comparison-matrix" minHeight={1340}>
          <LEDDisplayComparisonTool
            onSelectForCalculator={(series, specId) => {
              setCalculatorSelection({ series, specId });
              handleNavigate('calculator');
            }}
            onNavigateToRFQ={(series) => {
              setPrefilledSeries(series);
              handleNavigate('rfq');
            }}
          />
        </DeferredSection>

        {/* 03. Interactive LED Video Wall Configurator & Pixel Calculator */}
        <DeferredSection id="calculator" minHeight={1500}>
          <LEDWallCalculator
            initialSelection={calculatorSelection}
            onCaptureInquiry={handleCaptureInquiry}
            onNavigateToRFQ={() => handleNavigate('rfq')}
          />
        </DeferredSection>

        {/* 04. GOB vs COB vs SMD Hardware Architecture Guide */}
        <DeferredSection id="technology-guide" minHeight={900}>
          <TechComparisonSection />
        </DeferredSection>

        {/* 04b. Module guide: SMD / GOB / COB by pitch, from the module catalog */}
        <DeferredSection id="module-guide" minHeight={1500}>
          <LEDModuleGuide
            onSelectForCalculator={(series, specId) => {
              setCalculatorSelection({ series, specId });
              handleNavigate('calculator');
            }}
            onNavigateToRFQ={handleSelectForRFQ}
          />
        </DeferredSection>

        {/* 05. Hardware Catalog & Stock Matrix (In-Stock vs Import by Order) */}
        <DeferredSection id="products" minHeight={2260}>
          <LEDProductCatalog
            products={ledProducts}
            onSelectForCalculator={handleSelectForCalculator}
            onNavigateToRFQ={handleSelectForRFQ}
          />
        </DeferredSection>

        {/* 06. Supported Controllers Ecosystem (NovaStar, Huidu, Colorlight, Linsn, Brompton) */}
        <DeferredSection id="controllers" minHeight={720}>
          <ControllersEcosystem />
        </DeferredSection>

        {/* 07. Turnkey Industry Solutions */}
        <DeferredSection id="solutions" minHeight={2020}>
          <LEDSolutionsSection
            solutions={ledSolutions}
            onSelectSolution={(title) => handleSelectForRFQ(title)}
          />
        </DeferredSection>

        {/* 07B. Tailored Client Sector Journeys (Churches, Banks, DOOH, Stage Rentals, Studios) */}
        <DeferredSection id="sector-journeys" minHeight={1340}>
          <LEDSectorJourneys
            onSelectSectorForRFQ={(sectorName, specs) => {
              setPrefilledSeries(`${sectorName} — ${specs}`);
              handleNavigate('rfq');
            }}
            onSelectSectorForCalc={() => {
              handleNavigate('calculator');
            }}
          />
        </DeferredSection>

        {/* 08. Pixel Pitch vs. Viewing Distance Visualizer Simulator */}
        <DeferredSection id="pixel-pitch-visualizer" minHeight={890}>
          <PixelPitchVisualizer />
        </DeferredSection>

        {/* 09. Augmented Reality (AR) Room & Camera Visualizer Tool */}
        <DeferredSection id="ar-visualizer" minHeight={1300}>
          <LEDWallARVisualizer />
        </DeferredSection>

        {/* 09B. Interactive Before vs. After Venue Visualizer */}
        <DeferredSection id="venue-visualizer" minHeight={1300}>
          <LEDVenueBeforeAfterVisualizer
            onConfigureInCalculator={() => {
              handleNavigate('calculator');
            }}
            onNavigateToRFQ={(details) => {
              setPrefilledSeries(details);
              handleNavigate('rfq');
            }}
          />
        </DeferredSection>

        {/* 10. LED Screen Maintenance & Repair Portal (Upload Issue & Get Quotation) */}
        <DeferredSection id="maintenance" minHeight={980}>
          <LEDMaintenancePortal
            onCaptureMaintenanceRequest={handleCaptureMaintenanceRequest}
          />
        </DeferredSection>

        {/* 11. Global Benchmark Deployments & Real Case Studies */}
        <DeferredSection id="case-studies" minHeight={460}>
          <LEDCaseStudies
            caseStudies={caseStudies}
            isAdmin={isAdminAuthenticated}
          />
        </DeferredSection>

        {/* 12. Engineering Blog & Technical Knowledge Base */}
        <DeferredSection id="blog" minHeight={600}>
          <DemaqBlogSection
            posts={blogPosts}
            isAdmin={isAdminAuthenticated}
          />
        </DeferredSection>

        {/* 12B. Real-Time Proforma & Multi-Currency Engine (ETB / USD) */}
        <DeferredSection id="proforma-matrix" minHeight={1500}>
          <LEDProformaCurrencyMatrix
            onTransferToRFQ={(proformaDetails) => {
              setPrefilledSeries(proformaDetails);
              handleNavigate('rfq');
            }}
          />
        </DeferredSection>

        {/* 13. Official LED Video Wall Request for Quotation (RFQ) */}
        <DeferredSection id="rfq" minHeight={1040}>
          <LEDRFQSection
            config={config}
            onCaptureInquiry={handleCaptureInquiry}
            prefilledSeries={prefilledSeries}
          />
        </DeferredSection>
      </main>

      {/* Footer with Comprehensive Links, Social Channels, and Navigation */}
      <Suspense fallback={null}>
      <LEDFooter
        config={config}
        onNavigate={handleNavigate}
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenLegal={handleOpenLegal}
      />
      </Suspense>

      {/* Floating Demaq bot with Hover Effect and DEMAQ Logo */}
      <IdleMount>
        <FloatingChatbot config={config} published={publishedContent} />
      </IdleMount>

      {/* Global LED Hardware & Engineering Search Hub Modal */}
      <Suspense fallback={null}>
      {isSearchOpen && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onNavigate={handleNavigate}
        />
      )}
      </Suspense>

      {/* Secure Client Portal Modal (Firebase Auth & Real-Time Tracking) */}
      <Suspense fallback={null}>
      {isPortalOpen && (
        <LEDClientPortal
          isOpen={isPortalOpen}
          onClose={() => setIsPortalOpen(false)}
          config={config}
          inquiries={inquiries}
          maintenanceRequests={maintenanceRequests}
          onNavigateToRFQ={() => handleNavigate('rfq')}
          onNavigateToMaintenance={() => handleNavigate('maintenance')}
          onRequestNewQuote={handleCaptureInquiry}
          onRequestNewMaintenance={handleCaptureMaintenanceRequest}
        />
      )}
      </Suspense>

      {/* Legal & Compliance Modal (GDPR, Terms, Privacy, Refund, Data Deletion) */}
      <Suspense fallback={null}>
      {isLegalOpen && (
        <LegalComplianceModal
          isOpen={isLegalOpen}
          initialTab={legalInitialTab}
          onClose={() => setIsLegalOpen(false)}
        />
      )}
      </Suspense>

      {/* GDPR & Ethiopian Law Cookie Consent Banner */}
      <CookieConsentBanner
        onOpenPrivacyPolicy={() => handleOpenLegal('privacy')}
      />

      {/* Live Toast Alert Notification Component (Admin Only) */}
      {activeToastAlert && isAdminAuthenticated && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full p-4 rounded-2xl bg-slate-900/95 border-2 border-amber-500/50 shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-5 text-white flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <BellRing className="w-4 h-4 animate-bounce" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-amber-300 font-display">{activeToastAlert.title}</h5>
                <span className="text-[10px] font-mono text-slate-400 block">{activeToastAlert.channel}</span>
              </div>
            </div>
            <button
              onClick={() => setActiveToastAlert(null)}
              className="text-slate-400 hover:text-white p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="text-xs font-semibold text-slate-200">{activeToastAlert.clientName}</div>
          <p className="text-[11px] text-slate-400">{activeToastAlert.summary}</p>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              {activeToastAlert.channel === 'Preview only' ? 'No message was sent' : activeToastAlert.channel === 'Save failed' ? 'Please retry the change' : 'Saved to Firestore'}
            </span>
            <button
              onClick={() => { setActiveToastAlert(null); setIsAdminOpen(true); }}
              className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer"
            >
              <span>View in Demaq Studio</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* LED Enterprise Admin Studio Drawer (RFQs + Proformas + Blogs CMS + Case Studies + Instant Alerts) */}
      <Suspense fallback={null}>
      {isAdminOpen && (
        <LEDAdminStudioDrawer
          isOpen={isAdminOpen}
          initialTab={adminInitialTab}
          onClose={() => setIsAdminOpen(false)}
          config={config}
          onUpdateConfig={setConfig}
          inquiries={inquiries}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
          onDeleteInquiry={handleDeleteInquiry}
          maintenanceRequests={maintenanceRequests}
          onUpdateMaintenanceStatus={handleUpdateMaintenanceStatus}
          onDeleteMaintenanceRequest={handleDeleteMaintenanceRequest}
          blogPosts={blogPosts}
          onAddBlogPost={handleAddBlogPost}
          onUpdateBlogPost={handleUpdateBlogPost}
          onDeleteBlogPost={handleDeleteBlogPost}
          caseStudies={caseStudies}
          onAddCaseStudy={handleAddCaseStudy}
          onUpdateCaseStudy={handleUpdateCaseStudy}
          onDeleteCaseStudy={handleDeleteCaseStudy}
          alertSettings={alertSettings}
          onUpdateAlertSettings={setAlertSettings}
          alertLogs={alertLogs}
          onTriggerTestAlert={handleTriggerTestAlert}
          onClearAlertLogs={() => setAlertLogs([])}
        />
      )}
      </Suspense>
    </div>
  );
}
