/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
import { AILEDStudioArchitect } from './components/AILEDStudioArchitect';
import { LEDDisplayComparisonTool } from './components/LEDDisplayComparisonTool';
import { LEDWallCalculator } from './components/LEDWallCalculator';
import { TechComparisonSection } from './components/TechComparisonSection';
import { LEDProductCatalog } from './components/LEDProductCatalog';
import { ControllersEcosystem } from './components/ControllersEcosystem';
import { LEDSolutionsSection } from './components/LEDSolutionsSection';
import { LEDSectorJourneys } from './components/LEDSectorJourneys';
import { PixelPitchVisualizer } from './components/PixelPitchVisualizer';
import { LEDWallARVisualizer } from './components/LEDWallARVisualizer';
import { LEDVenueBeforeAfterVisualizer } from './components/LEDVenueBeforeAfterVisualizer';
import { LEDMaintenancePortal } from './components/LEDMaintenancePortal';
import { LEDCaseStudies } from './components/LEDCaseStudies';
import { DemaqBlogSection } from './components/DemaqBlogSection';
import { LEDProformaCurrencyMatrix } from './components/LEDProformaCurrencyMatrix';
import { LEDRFQSection } from './components/LEDRFQSection';
import { LEDFooter } from './components/LEDFooter';
import { PixelEyesBackground } from './components/PixelEyesBackground';
import { FloatingChatbot } from './components/FloatingChatbot';
import { LEDAdminStudioDrawer } from './components/LEDAdminStudioDrawer';
import { LEDClientPortal } from './components/LEDClientPortal';
import { SearchModal } from './components/SearchModal';
import { BellRing, X, ArrowRight, MessageSquare, Smartphone, Mail, Sparkles } from 'lucide-react';
import { auth, db, collection, onSnapshot, setDoc, updateDoc, deleteDoc, doc, query, where } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { isAdminUser } from './lib/adminAccess';
import { syncMarketTrendsToFirestore } from './services/realtimeSyncService';

const seededBlogPostIds = new Set(initialBlogPosts.map((post) => post.id));
const seededCaseStudyIds = new Set(ledCaseStudies.map((study) => study.id));

export default function App() {
  // 1. Config State
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('demaq_led_config_v3');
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
    if (!imgPath) return '/src/assets/images/led_hero_stage_real_1790853027067.jpg';
    if (imgPath.includes('church') || imgPath.includes('sanctuary')) return '/src/assets/images/led_worship_sanctuary_real_1790853041095.jpg';
    if (imgPath.includes('boardroom') || imgPath.includes('cob')) return '/src/assets/images/led_boardroom_real_1790853068703.jpg';
    if (imgPath.includes('control_room') || imgPath.includes('noc') || imgPath.includes('soc')) return '/src/assets/images/led_control_room_real_1790853095603.jpg';
    if (imgPath.includes('concert') || imgPath.includes('staging') || imgPath.includes('arena')) return '/src/assets/images/led_concert_stage_real_1790853083477.jpg';
    if (imgPath.includes('dooh') || imgPath.includes('outdoor') || imgPath.includes('billboard') || imgPath.includes('3d')) return '/src/assets/images/led_outdoor_dooh_real_1790853056151.jpg';
    if (imgPath.includes('virtual') || imgPath.includes('xr') || imgPath.includes('cinema')) return '/src/assets/images/led_virtual_xr_real_1790853110437.jpg';
    if (imgPath.includes('flex') || imgPath.includes('retail') || imgPath.includes('curved')) return '/src/assets/images/led_retail_flexible_real_1790853123520.jpg';
    return imgPath;
  };

  // 4. Blog Posts CMS State
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const currentSaved = localStorage.getItem('demaq_blog_posts_v5');
    const saved = currentSaved || localStorage.getItem('demaq_blog_posts_v4') || localStorage.getItem('demaq_blog_posts_v3');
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
    const currentSaved = localStorage.getItem('demaq_case_studies_v5');
    const saved = currentSaved || localStorage.getItem('demaq_case_studies_v4') || localStorage.getItem('demaq_case_studies_v3');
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

  // 6. Admin Alert Settings State
  const [alertSettings, setAlertSettings] = useState<AdminAlertSettings>(() => {
    const saved = localStorage.getItem('demaq_alert_settings_v3');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return initialAlertSettings;
  });

  // 7. Alert Logs State
  const [alertLogs, setAlertLogs] = useState<AlertNotification[]>(() => {
    const saved = localStorage.getItem('demaq_alert_logs_v4');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [];
  });

  // UI Modals & Active Toast
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setIsAdminAuthenticated(isAdminUser(user));
    });
  }, []);

  const [prefilledSeries, setPrefilledSeries] = useState<string>('');
  const [activeToastAlert, setActiveToastAlert] = useState<{
    title: string;
    clientName: string;
    summary: string;
    channel: string;
  } | null>(null);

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
    localStorage.setItem('demaq_led_config_v3', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('demaq_blog_posts_v5', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      setInquiries([]);
      setMaintenanceRequests([]);
      return;
    }

    const unsubscribeInquiries = onSnapshot(collection(db, 'inquiries'), (snapshot) => {
      setInquiries(snapshot.docs.map((item) => ({ ...item.data(), id: item.id } as LEDInquiry)));
    }, (error) => {
      console.error('Unable to load Firestore inquiries:', error);
    });
    const unsubscribeMaintenance = onSnapshot(collection(db, 'maintenanceRequests'), (snapshot) => {
      setMaintenanceRequests(snapshot.docs.map((item) => ({ ...item.data(), id: item.id } as MaintenanceRequest)));
    }, (error) => {
      console.error('Unable to load Firestore maintenance requests:', error);
    });

    return () => {
      unsubscribeInquiries();
      unsubscribeMaintenance();
    };
  }, [isAdminAuthenticated]);

  useEffect(() => {
    localStorage.setItem('demaq_case_studies_v5', JSON.stringify(caseStudies));
  }, [caseStudies]);

  useEffect(() => {
    localStorage.setItem('demaq_alert_settings_v3', JSON.stringify(alertSettings));
  }, [alertSettings]);

  useEffect(() => {
    localStorage.setItem('demaq_alert_logs_v4', JSON.stringify(alertLogs));
  }, [alertLogs]);

  // Real-time Firestore Sync Listeners
  useEffect(() => {
    try {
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

      return () => {
        unsubBlogs();
        unsubCases();
      };
    } catch (e) {
      console.warn('Firestore listener initialization fallback:', e);
    }
  }, [isAdminAuthenticated]);

  // Once-a-Day Automated Blog & Market Trends Generation (24-hour interval check)
  const { language } = useApp();
  useEffect(() => {
    if (!isAdminAuthenticated) return;

    const checkAndAutoGenerateDaily = async () => {
      try {
        const lastSyncKey = 'demaq_last_daily_auto_sync_v1';
        const lastSyncTime = localStorage.getItem(lastSyncKey);
        const now = Date.now();
        const oneDayMs = 24 * 60 * 60 * 1000;

        if (!lastSyncTime || now - parseInt(lastSyncTime, 10) > oneDayMs) {
          // Trigger backend sync & auto-generation of fresh blog posts & case studies
          const res = await syncMarketTrendsToFirestore(language);
          if (res.success) {
            localStorage.setItem(lastSyncKey, now.toString());
            console.log('[Auto-Generation] Daily blog & market trends successfully auto-generated:', res.message);
          }
        }
      } catch (err) {
        console.warn('[Auto-Generation] Daily check notice:', err);
      }
    };

    checkAndAutoGenerateDaily();
  }, [language, isAdminAuthenticated]);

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

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCaptureInquiry = async (data: Omit<LEDInquiry, 'id' | 'timestamp' | 'status'>) => {
    const newInquiry: LEDInquiry = {
      ...data,
      id: `rfq-${crypto.randomUUID()}`,
      email: data.email.trim().toLowerCase(),
      timestamp: new Date().toISOString(),
      status: 'new'
    };

    await setDoc(doc(db, 'inquiries', newInquiry.id), {
      ...newInquiry,
      ownerUid: auth.currentUser?.uid ?? null
    });
    setInquiries((prev) => [newInquiry, ...prev]);
    dispatchAlert(newInquiry);
  };

  const handleUpdateInquiryStatus = (id: string, status: LEDInquiry['status']) => {
    void updateDoc(doc(db, 'inquiries', id), { status }).catch((error) => {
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
    void deleteDoc(doc(db, 'inquiries', id)).catch((error) => {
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
    void updateDoc(doc(db, 'maintenanceRequests', id), { status }).catch((error) => {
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
    void deleteDoc(doc(db, 'maintenanceRequests', id)).catch((error) => {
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
    setBlogPosts((prev) => [post, ...prev]);
  };

  const handleUpdateBlogPost = (updated: BlogPost) => {
    setBlogPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteBlogPost = (id: string) => {
    void deleteDoc(doc(db, 'blogs', id)).then(() => {
      setBlogPosts((prev) => prev.filter((p) => p.id !== id));
    }).catch((error) => {
      console.error(`Unable to delete blog post ${id}:`, error);
    });
  };

  // Case Studies Handlers
  const handleAddCaseStudy = (study: LEDCaseStudy) => {
    setCaseStudies((prev) => [study, ...prev]);
  };

  const handleUpdateCaseStudy = (updated: LEDCaseStudy) => {
    setCaseStudies((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleDeleteCaseStudy = (id: string) => {
    void deleteDoc(doc(db, 'caseStudies', id)).then(() => {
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
    <div className={`min-h-screen transition-colors duration-400 ease-out flex flex-col font-sans selection:bg-cyan-500/25 selection:text-cyan-200 relative overflow-x-hidden ${
      isLight ? 'bg-[#fcf8f2] text-stone-900' : 'bg-[#091226] text-slate-100'
    }`}>
      {/* Unique Zero-Overhead Cyber LED Pixel Eyes Background Layer */}
      <PixelEyesBackground isLight={isLight} />

      {/* Ambient High-Tech Light Mode Warm Orange/Amber Logo Gradient Orbs & Subtle LED Grid Overlay */}
      {isLight ? (
        <>
          <div className="fixed inset-0 pointer-events-none z-0 led-grid-pattern opacity-80" aria-hidden="true" />
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-amber-400/18 blur-[120px]" />
            <div className="absolute top-1/4 -right-32 w-[38rem] h-[38rem] rounded-full bg-orange-400/15 blur-[130px]" />
            <div className="absolute top-1/2 -left-40 w-[36rem] h-[36rem] rounded-full bg-yellow-400/15 blur-[130px]" />
            <div className="absolute top-3/4 -right-40 w-[34rem] h-[34rem] rounded-full bg-amber-500/12 blur-[120px]" />
            <div className="absolute -bottom-20 left-1/3 w-[32rem] h-[32rem] rounded-full bg-orange-300/15 blur-[110px]" />
          </div>
        </>
      ) : (
        /* Dark Theme: Sophisticated Deep Navy Blue Cyber Orbs & High-Altitude Starry Atmosphere */
        <>
          <div className="fixed inset-0 pointer-events-none z-0 demaq-grid-bg opacity-70" aria-hidden="true" />
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-blue-900/18 blur-[140px]" />
            <div className="absolute top-1/4 -right-40 w-[40rem] h-[40rem] rounded-full bg-cyan-950/25 blur-[150px]" />
            <div className="absolute top-1/2 -left-32 w-[38rem] h-[38rem] rounded-full bg-indigo-950/20 blur-[130px]" />
            <div className="absolute top-3/4 -right-32 w-[36rem] h-[36rem] rounded-full bg-blue-950/25 blur-[130px]" />
            <div className="absolute -bottom-20 left-1/3 w-[34rem] h-[34rem] rounded-full bg-cyan-900/15 blur-[120px]" />
          </div>
        </>
      )}

      {/* Top Bar with DEMAQ Branding, In-Stock Alert & Navigation */}
      <Header
        config={config}
        onOpenPortal={() => setIsPortalOpen(true)}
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

        {/* 02. Interactive Side-by-Side Model Spec Comparison Matrix */}
        <LEDDisplayComparisonTool
          onSelectForCalculator={(series) => {
            setCalculatorSelection({ series });
            handleNavigate('calculator');
          }}
          onNavigateToRFQ={(series) => {
            setPrefilledSeries(series);
            handleNavigate('rfq');
          }}
        />

        {/* 03. Interactive LED Video Wall Configurator & Pixel Calculator */}
        <LEDWallCalculator
          initialSelection={calculatorSelection}
          onCaptureInquiry={handleCaptureInquiry}
          onNavigateToRFQ={() => handleNavigate('rfq')}
        />

        {/* 04. GOB vs COB vs SMD Hardware Architecture Guide */}
        <TechComparisonSection />

        {/* 05. Hardware Catalog & Stock Matrix (In-Stock vs Import by Order) */}
        <LEDProductCatalog
          products={ledProducts}
          onSelectForCalculator={handleSelectForCalculator}
          onNavigateToRFQ={handleSelectForRFQ}
        />

        {/* 06. Supported Controllers Ecosystem (NovaStar, Huidu, Colorlight, Linsn, Brompton) */}
        <ControllersEcosystem />

        {/* 07. Turnkey Industry Solutions */}
        <LEDSolutionsSection
          solutions={ledSolutions}
          onSelectSolution={(title) => handleSelectForRFQ(title)}
        />

        {/* 07B. Tailored Client Sector Journeys (Churches, Banks, DOOH, Stage Rentals, Studios) */}
        <LEDSectorJourneys
          onSelectSectorForRFQ={(sectorName, specs) => {
            setPrefilledSeries(`${sectorName} — ${specs}`);
            handleNavigate('rfq');
          }}
          onSelectSectorForCalc={() => {
            handleNavigate('calculator');
          }}
        />

        {/* 08. Pixel Pitch vs. Viewing Distance Visualizer Simulator */}
        <PixelPitchVisualizer />

        {/* 09. Augmented Reality (AR) Room & Camera Visualizer Tool */}
        <LEDWallARVisualizer />

        {/* 09B. Interactive Before vs. After Venue Visualizer */}
        <LEDVenueBeforeAfterVisualizer
          onConfigureInCalculator={() => {
            handleNavigate('calculator');
          }}
          onNavigateToRFQ={(details) => {
            setPrefilledSeries(details);
            handleNavigate('rfq');
          }}
        />

        {/* 10. LED Screen Maintenance & Repair Portal (Upload Issue & Get Quotation) */}
        <LEDMaintenancePortal
          onCaptureMaintenanceRequest={handleCaptureMaintenanceRequest}
        />

        {/* 11. Global Benchmark Deployments & Real Case Studies */}
        <LEDCaseStudies
          caseStudies={caseStudies}
          isAdmin={isAdminAuthenticated}
        />

        {/* 12. Engineering Blog & Technical Knowledge Base */}
        <DemaqBlogSection
          posts={blogPosts}
          isAdmin={isAdminAuthenticated}
        />

        {/* 12B. Real-Time Proforma & Multi-Currency Engine (ETB / USD) */}
        <LEDProformaCurrencyMatrix
          onTransferToRFQ={(proformaDetails) => {
            setPrefilledSeries(proformaDetails);
            handleNavigate('rfq');
          }}
        />

        {/* 13. Official LED Video Wall Request for Quotation (RFQ) */}
        <LEDRFQSection
          config={config}
          onCaptureInquiry={handleCaptureInquiry}
          prefilledSeries={prefilledSeries}
        />
      </main>

      {/* Footer with Comprehensive Links, Social Channels, and Navigation */}
      <LEDFooter
        config={config}
        onNavigate={handleNavigate}
        onOpenPortal={() => setIsPortalOpen(true)}
      />

      {/* Floating Demaq bot with Hover Effect and DEMAQ Logo */}
      <FloatingChatbot config={config} />

      {/* Global LED Hardware & Engineering Search Hub Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Secure Client Portal Modal (Firebase Auth & Real-Time Tracking) */}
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
      <LEDAdminStudioDrawer
        isOpen={isAdminOpen}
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
    </div>
  );
}
