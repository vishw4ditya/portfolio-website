import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_EXPERIENCES,
  DEFAULT_SKILLS,
  DEFAULT_EDUCATION,
  DEFAULT_CERTIFICATIONS,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultData';
import { subscribeToProfile } from '../services/profileService';
import { subscribeToProjects } from '../services/projectService';
import { subscribeToExperiences } from '../services/experienceService';
import { subscribeToSkills } from '../services/skillsService';
import { subscribeToEducation } from '../services/educationService';
import { subscribeToCertifications } from '../services/certificationService';
import { subscribeToAchievements } from '../services/achievementService';
import { subscribeToSocialLinks } from '../services/socialService';
import { subscribeToSiteSettings } from '../services/settingsService';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [experiences, setExperiences] = useState(DEFAULT_EXPERIENCES);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [certifications, setCertifications] = useState(DEFAULT_CERTIFICATIONS);
  const [achievements, setAchievements] = useState(DEFAULT_ACHIEVEMENTS);
  const [socialLinks, setSocialLinks] = useState(DEFAULT_SOCIAL_LINKS);
  const [siteSettings, setSiteSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const readyFlags = new Set();
    const markReady = (key) => {
      if (!active) return;
      readyFlags.add(key);
      if (readyFlags.size >= 3) {
        setLoading(false);
      }
    };

    const handleErr = (err) => {
      if (!active) return;
      setError(err?.message || 'Unable to sync live data.');
    };

    const unsubscribers = [
      subscribeToProfile((data) => {
        if (active) setProfile(data);
        markReady('profile');
      }, handleErr),
      subscribeToProjects((data) => {
        if (active) setProjects(data);
        markReady('projects');
      }, handleErr),
      subscribeToExperiences((data) => {
        if (active) setExperiences(data);
        markReady('experiences');
      }, handleErr),
      subscribeToSkills((data) => {
        if (active) setSkills(data);
        markReady('skills');
      }, handleErr),
      subscribeToEducation((data) => {
        if (active) setEducation(data);
        markReady('education');
      }, handleErr),
      subscribeToCertifications((data) => {
        if (active) setCertifications(data);
        markReady('certifications');
      }, handleErr),
      subscribeToAchievements((data) => {
        if (active) setAchievements(data);
        markReady('achievements');
      }, handleErr),
      subscribeToSocialLinks((data) => {
        if (active) setSocialLinks(data);
        markReady('socialLinks');
      }, handleErr),
      subscribeToSiteSettings((data) => {
        if (active) setSiteSettings(data);
        markReady('siteSettings');
      }, handleErr),
    ];

    const safetyTimer = setTimeout(() => {
      if (active) setLoading(false);
    }, 1200);

    return () => {
      active = false;
      clearTimeout(safetyTimer);
      unsubscribers.forEach((unsub) => {
        if (typeof unsub === 'function') unsub();
      });
    };
  }, []);

  // Update document title, meta description, and favicon dynamically from siteSettings
  useEffect(() => {
    if (siteSettings?.siteTitle || siteSettings?.seoTitle) {
      document.title = siteSettings.seoTitle || siteSettings.siteTitle;
    }
    if (siteSettings?.metaDescription || siteSettings?.seoDescription) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          'content',
          siteSettings.seoDescription || siteSettings.metaDescription
        );
      }
    }
    if (siteSettings?.faviconUrl) {
      const icon = document.querySelector('link[rel="icon"]');
      if (icon) icon.setAttribute('href', siteSettings.faviconUrl);
    }
  }, [siteSettings]);

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        experiences,
        skills,
        education,
        certifications,
        achievements,
        socialLinks,
        siteSettings,
        loading,
        error,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
