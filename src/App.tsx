/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ProfessionalPanel } from './components/ProfessionalPanel';
import { TopNav } from './components/TopNav';
import {
  DEFAULT_EMAIL,
  DEFAULT_RESUME_DATA,
  DEFAULT_SOCIAL_LINKS,
} from './data/defaults';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ResumeData, SocialLinkItem } from './types';

export default function App() {
  const [socialLinks, setSocialLinks, resetSocialLinks] = useLocalStorage<
    SocialLinkItem[]
  >('rd_social_links_v2', DEFAULT_SOCIAL_LINKS);
  const [email, setEmail] = useLocalStorage<string>(
    'rd_contact_email_v2',
    DEFAULT_EMAIL
  );
  const [resumeData, setResumeData, resetResumeData] =
    useLocalStorage<ResumeData>('rd_resume_data_v2', DEFAULT_RESUME_DATA);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#141414]">
      <TopNav onOpenResume={() => setIsResumeOpen(true)} />
      <ProfessionalPanel
        socialLinks={socialLinks}
        onUpdateSocialLinks={setSocialLinks}
        onResetSocialLinks={resetSocialLinks}
        email={email}
        onUpdateEmail={setEmail}
        resumeData={resumeData}
        onUpdateResume={setResumeData}
        onResetResume={resetResumeData}
        isResumeOpen={isResumeOpen}
        onOpenResume={() => setIsResumeOpen(true)}
        onCloseResume={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
