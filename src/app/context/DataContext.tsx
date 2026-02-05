import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PenTool, Code, Zap, Layers } from 'lucide-react';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  orderBy,
  query
} from 'firebase/firestore';
import { db } from '../../lib/firebase';

// Data Types
export type ServiceItem = {
  id: string;
  title: string;
  desc: string;
  iconType: 'PenTool' | 'Code' | 'Zap' | 'Layers';
  order?: number;
};

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  createdAt?: Date;
};

export type ContactItem = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt?: Date;
  status?: 'new' | 'read' | 'replied';
};

// Fallback data for when Firebase is not connected
const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: '01',
    title: 'Vibe Design',
    desc: 'AI 생성형 모델을 활용한 초현실적 비주얼 크리에이티브. 브랜드의 아이덴티티를 시각적으로 구체화합니다.',
    iconType: 'PenTool'
  },
  {
    id: '02',
    title: 'Vibe Coding',
    desc: 'AI 페어 프로그래밍을 통한 고효율 개발 프로세스. 클린 코드와 최적화된 아키텍처를 제공합니다.',
    iconType: 'Code'
  },
  {
    id: '03',
    title: 'AI Automation',
    desc: '반복적인 업무를 AI 에이전트로 자동화하여 비즈니스 효율성을 극대화하는 워크플로우를 설계합니다.',
    iconType: 'Zap'
  },
  {
    id: '04',
    title: 'Contents Flow',
    desc: '데이터 기반의 트렌드 분석과 AI 카피라이팅으로 사용자를 사로잡는 킬러 콘텐츠를 제작합니다.',
    iconType: 'Layers'
  }
];

const FALLBACK_PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: 'Neon City Branding',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1728330458318-70438beffc44?q=80&w=800&auto=format&fit=crop',
    description: '미래 도시의 역동성을 담아낸 네온 사인 기반의 브랜딩 프로젝트입니다.'
  },
  {
    id: '2',
    title: 'Fintech Dashboard',
    category: 'Coding',
    image: 'https://images.unsplash.com/photo-1578070581071-d9b52bf80993?q=80&w=800&auto=format&fit=crop',
    description: '복잡한 금융 데이터를 직관적으로 시각화한 대시보드 UI입니다.'
  },
  {
    id: '3',
    title: 'Auto-Email Agent',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1582406592664-24b0c8705265?q=80&w=800&auto=format&fit=crop',
    description: 'AI 기반의 이메일 자동화 시스템입니다.'
  },
  {
    id: '4',
    title: 'Tech Blog Series',
    category: 'Contents',
    image: 'https://images.unsplash.com/photo-1599837487527-e009248aa71b?q=80&w=800&auto=format&fit=crop',
    description: '최신 기술 트렌드를 심도 있게 다룬 테크 블로그 시리즈입니다.'
  },
  {
    id: '5',
    title: 'AI Fashion Lookbook',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1765489638717-f6059db71ed5?q=80&w=800&auto=format&fit=crop',
    description: '생성형 AI를 활용하여 제작한 가상의 패션 룩북입니다.'
  },
  {
    id: '6',
    title: 'SaaS Landing Page',
    category: 'Coding',
    image: 'https://images.unsplash.com/photo-1659841064804-5f507b1b488a?q=80&w=800&auto=format&fit=crop',
    description: 'SaaS 제품의 핵심 가치를 효과적으로 전달하는 고전환 랜딩 페이지입니다.'
  },
];

// Context Interface
interface DataContextType {
  services: ServiceItem[];
  portfolioItems: PortfolioItem[];
  contacts: ContactItem[];
  loading: boolean;
  updateService: (id: string, updatedService: Partial<ServiceItem>) => Promise<void>;
  updatePortfolio: (id: string, updatedItem: Partial<PortfolioItem>) => Promise<void>;
  updateContact: (id: string, updatedContact: Partial<ContactItem>) => Promise<void>;
  addService: (newService: Omit<ServiceItem, 'id'>) => Promise<void>;
  addPortfolio: (newItem: Omit<PortfolioItem, 'id'>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  deletePortfolio: (id: string) => Promise<void>;
  deleteContact: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(FALLBACK_PORTFOLIO);
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to services collection
    const servicesQuery = query(collection(db, 'services'), orderBy('order', 'asc'));
    const unsubServices = onSnapshot(servicesQuery,
      (snapshot) => {
        if (!snapshot.empty) {
          const servicesData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as ServiceItem[];
          setServices(servicesData);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Firestore services subscription error:', error);
        setLoading(false);
      }
    );

    // Subscribe to portfolios collection
    const portfoliosQuery = query(collection(db, 'portfolios'), orderBy('createdAt', 'desc'));
    const unsubPortfolios = onSnapshot(portfoliosQuery,
      (snapshot) => {
        if (!snapshot.empty) {
          const portfolioData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as PortfolioItem[];
          setPortfolioItems(portfolioData);
        }
      },
      (error) => {
        console.warn('Firestore portfolios subscription error:', error);
      }
    );

    // Subscribe to contacts collection
    const contactsQuery = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    const unsubContacts = onSnapshot(contactsQuery,
      (snapshot) => {
        const contactsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          status: doc.data().status || 'new'
        })) as ContactItem[];
        setContacts(contactsData);
      },
      (error) => {
        console.warn('Firestore contacts subscription error:', error);
      }
    );

    return () => {
      unsubServices();
      unsubPortfolios();
      unsubContacts();
    };
  }, []);

  const updateService = async (id: string, updatedService: Partial<ServiceItem>) => {
    const docRef = doc(db, 'services', id);
    await updateDoc(docRef, updatedService);
  };

  const updatePortfolio = async (id: string, updatedItem: Partial<PortfolioItem>) => {
    const docRef = doc(db, 'portfolios', id);
    await updateDoc(docRef, updatedItem);
  };

  const addService = async (newService: Omit<ServiceItem, 'id'>) => {
    await addDoc(collection(db, 'services'), {
      ...newService,
      order: services.length + 1
    });
  };

  const addPortfolio = async (newItem: Omit<PortfolioItem, 'id'>) => {
    await addDoc(collection(db, 'portfolios'), {
      ...newItem,
      createdAt: new Date()
    });
  };

  const deleteService = async (id: string) => {
    await deleteDoc(doc(db, 'services', id));
  };

  const deletePortfolio = async (id: string) => {
    await deleteDoc(doc(db, 'portfolios', id));
  };

  const updateContact = async (id: string, updatedContact: Partial<ContactItem>) => {
    const docRef = doc(db, 'contacts', id);
    await updateDoc(docRef, updatedContact);
  };

  const deleteContact = async (id: string) => {
    await deleteDoc(doc(db, 'contacts', id));
  };

  return (
    <DataContext.Provider value={{
      services,
      portfolioItems,
      contacts,
      loading,
      updateService,
      updatePortfolio,
      updateContact,
      addService,
      addPortfolio,
      deleteService,
      deletePortfolio,
      deleteContact
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    // Provide a fallback context for isolated component previews
    return {
      services: FALLBACK_SERVICES,
      portfolioItems: FALLBACK_PORTFOLIO,
      contacts: [],
      loading: false,
      updateService: async () => console.warn('DataContext: updateService called outside provider'),
      updatePortfolio: async () => console.warn('DataContext: updatePortfolio called outside provider'),
      updateContact: async () => console.warn('DataContext: updateContact called outside provider'),
      addService: async () => console.warn('DataContext: addService called outside provider'),
      addPortfolio: async () => console.warn('DataContext: addPortfolio called outside provider'),
      deleteService: async () => console.warn('DataContext: deleteService called outside provider'),
      deletePortfolio: async () => console.warn('DataContext: deletePortfolio called outside provider'),
      deleteContact: async () => console.warn('DataContext: deleteContact called outside provider'),
    };
  }
  return context;
};

// Helper component to render icons based on string name
export const IconRenderer = ({ type, className }: { type: string, className?: string }) => {
  switch (type) {
    case 'PenTool': return <PenTool className={className} />;
    case 'Code': return <Code className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Layers': return <Layers className={className} />;
    default: return <PenTool className={className} />;
  }
};
