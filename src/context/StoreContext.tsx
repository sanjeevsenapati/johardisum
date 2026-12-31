import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityItem,
  ContactEnquiry,
  GalleryItem,
  Member,
  MembershipApplication,
  NewsEvent,
  SiteSettings,
} from '../types';
import {
  INITIAL_ACTIVITIES,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_MEMBERS,
  INITIAL_SETTINGS,
} from '../data/initialData';

interface StoreState {
  settings: SiteSettings;
  members: Member[];
  activities: ActivityItem[];
  events: NewsEvent[];
  gallery: GalleryItem[];
  applications: MembershipApplication[];
  enquiries: ContactEnquiry[];
}

interface StoreContextValue extends StoreState {
  updateSettings: (next: Partial<SiteSettings>) => void;
  addMember: (member: Omit<Member, 'id' | 'order'>) => void;
  updateMember: (id: string, patch: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  submitApplication: (
    app: Omit<MembershipApplication, 'id' | 'status' | 'submittedAt'>
  ) => MembershipApplication;
  reviewApplication: (id: string, decision: 'Approved' | 'Rejected') => void;
  submitEnquiry: (
    enquiry: Omit<ContactEnquiry, 'id' | 'submittedAt' | 'status'>
  ) => ContactEnquiry;
  markEnquiryReviewed: (id: string) => void;
  addEvent: (event: Omit<NewsEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  addActivity: (activity: Omit<ActivityItem, 'id'>) => void;
  deleteActivity: (id: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'johardisum_odisha_cms_v1';

const defaultState: StoreState = {
  settings: INITIAL_SETTINGS,
  members: INITIAL_MEMBERS,
  activities: INITIAL_ACTIVITIES,
  events: INITIAL_EVENTS,
  gallery: INITIAL_GALLERY,
  applications: [],
  enquiries: [],
};

function loadInitialState(): StoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    return {
      settings: { ...INITIAL_SETTINGS, ...(parsed.settings ?? {}) },
      members: Array.isArray(parsed.members) && parsed.members.length > 0 ? parsed.members : INITIAL_MEMBERS,
      activities: Array.isArray(parsed.activities) ? parsed.activities : INITIAL_ACTIVITIES,
      events: Array.isArray(parsed.events) ? parsed.events : INITIAL_EVENTS,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : INITIAL_GALLERY,
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return defaultState;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  const updateSettings = (next: Partial<SiteSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...next },
    }));
  };

  const addMember = (member: Omit<Member, 'id' | 'order'>) => {
    setState((prev) => {
      const nextOrder = prev.members.reduce((max, m) => Math.max(max, m.order), 0) + 1;
      const newMember: Member = {
        ...member,
        id: `mem-${Date.now()}`,
        order: nextOrder,
      };
      return { ...prev, members: [...prev.members, newMember] };
    });
  };

  const updateMember = (id: string, patch: Partial<Member>) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const deleteMember = (id: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id),
    }));
  };

  const submitApplication = (
    app: Omit<MembershipApplication, 'id' | 'status' | 'submittedAt'>
  ): MembershipApplication => {
    const created: MembershipApplication = {
      ...app,
      id: `APP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      applications: [created, ...prev.applications],
    }));
    return created;
  };

  const reviewApplication = (id: string, decision: 'Approved' | 'Rejected') => {
    setState((prev) => {
      const target = prev.applications.find((a) => a.id === id);
      if (!target) return prev;

      let assignedMemberId = target.assignedMemberId;
      let updatedMembers = prev.members;

      if (decision === 'Approved' && target.status !== 'Approved') {
        const year = new Date().getFullYear();
        const serial = String(prev.members.length + 1).padStart(4, '0');
        assignedMemberId = `JDO-${year}-${serial}`;
        const nextOrder = prev.members.reduce((max, m) => Math.max(max, m.order), 0) + 1;
        updatedMembers = [
          ...prev.members,
          {
            id: `mem-${Date.now()}`,
            order: nextOrder,
            name: target.fullName,
            designation: 'Member',
            membershipId: assignedMemberId,
            joinedYear: String(year),
            isVerifiedExecutive: false,
          },
        ];
      }

      return {
        ...prev,
        members: updatedMembers,
        applications: prev.applications.map((a) =>
          a.id === id ? { ...a, status: decision, assignedMemberId } : a
        ),
      };
    });
  };

  const submitEnquiry = (
    enquiry: Omit<ContactEnquiry, 'id' | 'submittedAt' | 'status'>
  ): ContactEnquiry => {
    const created: ContactEnquiry = {
      ...enquiry,
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      status: 'New',
    };
    setState((prev) => ({
      ...prev,
      enquiries: [created, ...prev.enquiries],
    }));
    return created;
  };

  const markEnquiryReviewed = (id: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) =>
        e.id === id ? { ...e, status: 'Reviewed' } : e
      ),
    }));
  };

  const addEvent = (event: Omit<NewsEvent, 'id'>) => {
    setState((prev) => ({
      ...prev,
      events: [{ ...event, id: `evt-${Date.now()}` }, ...prev.events],
    }));
  };

  const deleteEvent = (id: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== id),
    }));
  };

  const addActivity = (activity: Omit<ActivityItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      activities: [{ ...activity, id: `act-${Date.now()}` }, ...prev.activities],
    }));
  };

  const deleteActivity = (id: string) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== id),
    }));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      gallery: [{ ...item, id: `gal-${Date.now()}` }, ...prev.gallery],
    }));
  };

  const deleteGalleryItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  };

  return (
    <StoreContext.Provider
      value={{
        ...state,
        updateSettings,
        addMember,
        updateMember,
        deleteMember,
        submitApplication,
        reviewApplication,
        submitEnquiry,
        markEnquiryReviewed,
        addEvent,
        deleteEvent,
        addActivity,
        deleteActivity,
        addGalleryItem,
        deleteGalleryItem,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
