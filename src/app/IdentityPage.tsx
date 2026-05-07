import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Mail, Github, Linkedin, MapPin, Calendar, Award, Code, BookOpen, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { githubService, GitHubUser } from './services/github';

export default function IdentityPage() {
  const navigate = useNavigate();
  const [githubProfile, setGithubProfile] = useState<GitHubUser | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await githubService.getUserProfile();
        setGithubProfile(profile);
      } catch (error) {
        console.error('Failed to fetch GitHub profile:', error);
      }
    };
    fetchProfile();
  }, []);

  const qrCodeSVG = `<svg version="1.0" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
	 viewBox="0 0 100 100" enable-background="new 0 0 100 100" xml:space="preserve">
	
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100" height="100" viewBox="0 0 2000 2000" x="0" y="0" shape-rendering="crispEdges"><defs/><rect x="0" y="0" width="2000" height="2000" fill="#ffffff"/><rect x="840" y="200" width="64" height="64" fill="#000000"/><rect x="1160" y="200" width="64" height="64" fill="#000000"/><rect x="712" y="264" width="64" height="64" fill="#000000"/><rect x="776" y="264" width="64" height="64" fill="#000000"/><rect x="840" y="264" width="64" height="64" fill="#000000"/><rect x="1032" y="264" width="64" height="64" fill="#000000"/><rect x="1096" y="264" width="64" height="64" fill="#000000"/><rect x="1224" y="264" width="64" height="64" fill="#000000"/><rect x="712" y="328" width="64" height="64" fill="#000000"/><rect x="1160" y="328" width="64" height="64" fill="#000000"/><rect x="1224" y="328" width="64" height="64" fill="#000000"/><rect x="776" y="392" width="64" height="64" fill="#000000"/><rect x="968" y="392" width="64" height="64" fill="#000000"/><rect x="1160" y="392" width="64" height="64" fill="#000000"/><rect x="1224" y="392" width="64" height="64" fill="#000000"/><rect x="712" y="456" width="64" height="64" fill="#000000"/><rect x="776" y="456" width="64" height="64" fill="#000000"/><rect x="840" y="456" width="64" height="64" fill="#000000"/><rect x="968" y="456" width="64" height="64" fill="#000000"/><rect x="1032" y="456" width="64" height="64" fill="#000000"/><rect x="1096" y="456" width="64" height="64" fill="#000000"/><rect x="1224" y="456" width="64" height="64" fill="#000000"/><rect x="712" y="520" width="64" height="64" fill="#000000"/><rect x="840" y="520" width="64" height="64" fill="#000000"/><rect x="968" y="520" width="64" height="64" fill="#000000"/><rect x="1160" y="520" width="64" height="64" fill="#000000"/><rect x="712" y="584" width="64" height="64" fill="#000000"/><rect x="840" y="584" width="64" height="64" fill="#000000"/><rect x="968" y="584" width="64" height="64" fill="#000000"/><rect x="1096" y="584" width="64" height="64" fill="#000000"/><rect x="1224" y="584" width="64" height="64" fill="#000000"/><rect x="712" y="648" width="64" height="64" fill="#000000"/><rect x="840" y="648" width="64" height="64" fill="#000000"/><rect x="904" y="648" width="64" height="64" fill="#000000"/><rect x="200" y="712" width="64" height="64" fill="#000000"/><rect x="264" y="712" width="64" height="64" fill="#000000"/><rect x="392" y="712" width="64" height="64" fill="#000000"/><rect x="584" y="712" width="64" height="64" fill="#000000"/><rect x="648" y="712" width="64" height="64" fill="#000000"/><rect x="904" y="712" width="64" height="64" fill="#000000"/><rect x="968" y="712" width="64" height="64" fill="#000000"/><rect x="1032" y="712" width="64" height="64" fill="#000000"/><rect x="1096" y="712" width="64" height="64" fill="#000000"/><rect x="1224" y="712" width="64" height="64" fill="#000000"/><rect x="1352" y="712" width="64" height="64" fill="#000000"/><rect x="1416" y="712" width="64" height="64" fill="#000000"/><rect x="1480" y="712" width="64" height="64" fill="#000000"/><rect x="1608" y="712" width="64" height="64" fill="#000000"/><rect x="1672" y="712" width="64" height="64" fill="#000000"/><rect x="200" y="776" width="64" height="64" fill="#000000"/><rect x="328" y="776" width="64" height="64" fill="#000000"/><rect x="456" y="776" width="64" height="64" fill="#000000"/><rect x="520" y="776" width="64" height="64" fill="#000000"/><rect x="712" y="776" width="64" height="64" fill="#000000"/><rect x="776" y="776" width="64" height="64" fill="#000000"/><rect x="904" y="776" width="64" height="64" fill="#000000"/><rect x="968" y="776" width="64" height="64" fill="#000000"/><rect x="1032" y="776" width="64" height="64" fill="#000000"/><rect x="1096" y="776" width="64" height="64" fill="#000000"/><rect x="1160" y="776" width="64" height="64" fill="#000000"/><rect x="1224" y="776" width="64" height="64" fill="#000000"/><rect x="1352" y="776" width="64" height="64" fill="#000000"/><rect x="1480" y="776" width="64" height="64" fill="#000000"/><rect x="1672" y="776" width="64" height="64" fill="#000000"/><rect x="328" y="840" width="64" height="64" fill="#000000"/><rect x="520" y="840" width="64" height="64" fill="#000000"/><rect x="584" y="840" width="64" height="64" fill="#000000"/><rect x="712" y="840" width="64" height="64" fill="#000000"/><rect x="904" y="840" width="64" height="64" fill="#000000"/><rect x="968" y="840" width="64" height="64" fill="#000000"/><rect x="1288" y="840" width="64" height="64" fill="#000000"/><rect x="1352" y="840" width="64" height="64" fill="#000000"/><rect x="1416" y="840" width="64" height="64" fill="#000000"/><rect x="1544" y="840" width="64" height="64" fill="#000000"/><rect x="1608" y="840" width="64" height="64" fill="#000000"/><rect x="200" y="904" width="64" height="64" fill="#000000"/><rect x="264" y="904" width="64" height="64" fill="#000000"/><rect x="328" y="904" width="64" height="64" fill="#000000"/><rect x="392" y="904" width="64" height="64" fill="#000000"/><rect x="648" y="904" width="64" height="64" fill="#000000"/><rect x="776" y="904" width="64" height="64" fill="#000000"/><rect x="840" y="904" width="64" height="64" fill="#000000"/><rect x="904" y="904" width="64" height="64" fill="#000000"/><rect x="968" y="904" width="64" height="64" fill="#000000"/><rect x="1096" y="904" width="64" height="64" fill="#000000"/><rect x="1224" y="904" width="64" height="64" fill="#000000"/><rect x="1288" y="904" width="64" height="64" fill="#000000"/><rect x="1352" y="904" width="64" height="64" fill="#000000"/><rect x="1416" y="904" width="64" height="64" fill="#000000"/><rect x="1480" y="904" width="64" height="64" fill="#000000"/><rect x="1736" y="904" width="64" height="64" fill="#000000"/><rect x="328" y="968" width="64" height="64" fill="#000000"/><rect x="584" y="968" width="64" height="64" fill="#000000"/><rect x="648" y="968" width="64" height="64" fill="#000000"/><rect x="712" y="968" width="64" height="64" fill="#000000"/><rect x="840" y="968" width="64" height="64" fill="#000000"/><rect x="904" y="968" width="64" height="64" fill="#000000"/><rect x="1032" y="968" width="64" height="64" fill="#000000"/><rect x="1224" y="968" width="64" height="64" fill="#000000"/><rect x="1352" y="968" width="64" height="64" fill="#000000"/><rect x="1416" y="968" width="64" height="64" fill="#000000"/><rect x="1608" y="968" width="64" height="64" fill="#000000"/><rect x="1672" y="968" width="64" height="64" fill="#000000"/><rect x="1736" y="968" width="64" height="64" fill="#000000"/><rect x="328" y="1032" width="64" height="64" fill="#000000"/><rect x="392" y="1032" width="64" height="64" fill="#000000"/><rect x="456" y="1032" width="64" height="64" fill="#000000"/><rect x="648" y="1032" width="64" height="64" fill="#000000"/><rect x="712" y="1032" width="64" height="64" fill="#000000"/><rect x="904" y="1032" width="64" height="64" fill="#000000"/><rect x="1416" y="1032" width="64" height="64" fill="#000000"/><rect x="1480" y="1032" width="64" height="64" fill="#000000"/><rect x="1608" y="1032" width="64" height="64" fill="#000000"/><rect x="1672" y="1032" width="64" height="64" fill="#000000"/><rect x="1736" y="1032" width="64" height="64" fill="#000000"/><rect x="200" y="1096" width="64" height="64" fill="#000000"/><rect x="456" y="1096" width="64" height="64" fill="#000000"/><rect x="520" y="1096" width="64" height="64" fill="#000000"/><rect x="584" y="1096" width="64" height="64" fill="#000000"/><rect x="648" y="1096" width="64" height="64" fill="#000000"/><rect x="776" y="1096" width="64" height="64" fill="#000000"/><rect x="904" y="1096" width="64" height="64" fill="#000000"/><rect x="1032" y="1096" width="64" height="64" fill="#000000"/><rect x="1160" y="1096" width="64" height="64" fill="#000000"/><rect x="1224" y="1096" width="64" height="64" fill="#000000"/><rect x="1352" y="1096" width="64" height="64" fill="#000000"/><rect x="1480" y="1096" width="64" height="64" fill="#000000"/><rect x="1544" y="1096" width="64" height="64" fill="#000000"/><rect x="1736" y="1096" width="64" height="64" fill="#000000"/><rect x="264" y="1160" width="64" height="64" fill="#000000"/><rect x="328" y="1160" width="64" height="64" fill="#000000"/><rect x="456" y="1160" width="64" height="64" fill="#000000"/><rect x="648" y="1160" width="64" height="64" fill="#000000"/><rect x="712" y="1160" width="64" height="64" fill="#000000"/><rect x="840" y="1160" width="64" height="64" fill="#000000"/><rect x="904" y="1160" width="64" height="64" fill="#000000"/><rect x="1032" y="1160" width="64" height="64" fill="#000000"/><rect x="1096" y="1160" width="64" height="64" fill="#000000"/><rect x="1352" y="1160" width="64" height="64" fill="#000000"/><rect x="1416" y="1160" width="64" height="64" fill="#000000"/><rect x="200" y="1224" width="64" height="64" fill="#000000"/><rect x="264" y="1224" width="64" height="64" fill="#000000"/><rect x="328" y="1224" width="64" height="64" fill="#000000"/><rect x="392" y="1224" width="64" height="64" fill="#000000"/><rect x="456" y="1224" width="64" height="64" fill="#000000"/><rect x="520" y="1224" width="64" height="64" fill="#000000"/><rect x="584" y="1224" width="64" height="64" fill="#000000"/><rect x="648" y="1224" width="64" height="64" fill="#000000"/><rect x="712" y="1224" width="64" height="64" fill="#000000"/><rect x="840" y="1224" width="64" height="64" fill="#000000"/><rect x="968" y="1224" width="64" height="64" fill="#000000"/><rect x="1096" y="1224" width="64" height="64" fill="#000000"/><rect x="1224" y="1224" width="64" height="64" fill="#000000"/><rect x="1288" y="1224" width="64" height="64" fill="#000000"/><rect x="1352" y="1224" width="64" height="64" fill="#000000"/><rect x="1416" y="1224" width="64" height="64" fill="#000000"/><rect x="1480" y="1224" width="64" height="64" fill="#000000"/><rect x="1736" y="1224" width="64" height="64" fill="#000000"/><rect x="712" y="1288" width="64" height="64" fill="#000000"/><rect x="968" y="1288" width="64" height="64" fill="#000000"/><rect x="1032" y="1288" width="64" height="64" fill="#000000"/><rect x="1096" y="1288" width="64" height="64" fill="#000000"/><rect x="1224" y="1288" width="64" height="64" fill="#000000"/><rect x="1480" y="1288" width="64" height="64" fill="#000000"/><rect x="712" y="1352" width="64" height="64" fill="#000000"/><rect x="840" y="1352" width="64" height="64" fill="#000000"/><rect x="904" y="1352" width="64" height="64" fill="#000000"/><rect x="968" y="1352" width="64" height="64" fill="#000000"/><rect x="1032" y="1352" width="64" height="64" fill="#000000"/><rect x="1160" y="1352" width="64" height="64" fill="#000000"/><rect x="1224" y="1352" width="64" height="64" fill="#000000"/><rect x="1352" y="1352" width="64" height="64" fill="#000000"/><rect x="1480" y="1352" width="64" height="64" fill="#000000"/><rect x="1544" y="1352" width="64" height="64" fill="#000000"/><rect x="1672" y="1352" width="64" height="64" fill="#000000"/><rect x="1736" y="1352" width="64" height="64" fill="#000000"/><rect x="840" y="1416" width="64" height="64" fill="#000000"/><rect x="968" y="1416" width="64" height="64" fill="#000000"/><rect x="1032" y="1416" width="64" height="64" fill="#000000"/><rect x="1224" y="1416" width="64" height="64" fill="#000000"/><rect x="1480" y="1416" width="64" height="64" fill="#000000"/><rect x="1544" y="1416" width="64" height="64" fill="#000000"/><rect x="1608" y="1416" width="64" height="64" fill="#000000"/><rect x="1672" y="1416" width="64" height="64" fill="#000000"/><rect x="1736" y="1416" width="64" height="64" fill="#000000"/><rect x="968" y="1480" width="64" height="64" fill="#000000"/><rect x="1096" y="1480" width="64" height="64" fill="#000000"/><rect x="1160" y="1480" width="64" height="64" fill="#000000"/><rect x="1224" y="1480" width="64" height="64" fill="#000000"/><rect x="1288" y="1480" width="64" height="64" fill="#000000"/><rect x="1352" y="1480" width="64" height="64" fill="#000000"/><rect x="1416" y="1480" width="64" height="64" fill="#000000"/><rect x="1480" y="1480" width="64" height="64" fill="#000000"/><rect x="1608" y="1480" width="64" height="64" fill="#000000"/><rect x="1672" y="1480" width="64" height="64" fill="#000000"/><rect x="712" y="1544" width="64" height="64" fill="#000000"/><rect x="776" y="1544" width="64" height="64" fill="#000000"/><rect x="840" y="1544" width="64" height="64" fill="#000000"/><rect x="904" y="1544" width="64" height="64" fill="#000000"/><rect x="1032" y="1544" width="64" height="64" fill="#000000"/><rect x="1160" y="1544" width="64" height="64" fill="#000000"/><rect x="1224" y="1544" width="64" height="64" fill="#000000"/><rect x="1288" y="1544" width="64" height="64" fill="#000000"/><rect x="1416" y="1544" width="64" height="64" fill="#000000"/><rect x="1480" y="1544" width="64" height="64" fill="#000000"/><rect x="840" y="1608" width="64" height="64" fill="#000000"/><rect x="968" y="1608" width="64" height="64" fill="#000000"/><rect x="1032" y="1608" width="64" height="64" fill="#000000"/><rect x="1160" y="1608" width="64" height="64" fill="#000000"/><rect x="1416" y="1608" width="64" height="64" fill="#000000"/><rect x="1544" y="1608" width="64" height="64" fill="#000000"/><rect x="1608" y="1608" width="64" height="64" fill="#000000"/><rect x="1736" y="1608" width="64" height="64" fill="#000000"/><rect x="712" y="1672" width="64" height="64" fill="#000000"/><rect x="776" y="1672" width="64" height="64" fill="#000000"/><rect x="840" y="1672" width="64" height="64" fill="#000000"/><rect x="1224" y="1672" width="64" height="64" fill="#000000"/><rect x="1288" y="1672" width="64" height="64" fill="#000000"/><rect x="1544" y="1672" width="64" height="64" fill="#000000"/><rect x="1672" y="1672" width="64" height="64" fill="#000000"/><rect x="1736" y="1672" width="64" height="64" fill="#000000"/><rect x="712" y="1736" width="64" height="64" fill="#000000"/><rect x="840" y="1736" width="64" height="64" fill="#000000"/><rect x="968" y="1736" width="64" height="64" fill="#000000"/><rect x="1032" y="1736" width="64" height="64" fill="#000000"/><rect x="1096" y="1736" width="64" height="64" fill="#000000"/><rect x="1224" y="1736" width="64" height="64" fill="#000000"/><rect x="1480" y="1736" width="64" height="64" fill="#000000"/><rect x="1544" y="1736" width="64" height="64" fill="#000000"/><rect x="1672" y="1736" width="64" height="64" fill="#000000"/><rect x="1736" y="1736" width="64" height="64" fill="#000000"/><svg version="1.1" id="Ebene_1" x="200" y="200" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M21.2-0.1C9.5-0.1-0.1,9.5-0.1,21.2v78.8v100v100v100v100v100v78.8c0,11.7,9.5,21.3,21.3,21.3h657.6  c11.7,0,21.3-9.5,21.3-21.3V600V500V400V300V200v-100V21.2c0-11.7-9.5-21.3-21.3-21.3H21.2z M600,200v100v100v100v87.8  c0,6.8-5.5,12.2-12.2,12.2H112.2c-6.8,0-12.2-5.5-12.2-12.2V500V400V300V200v-87.8c0-6.8,5.5-12.2,12.2-12.2h475.6  c6.8,0,12.2,5.5,12.2,12.2V200z"/>
</svg>
<svg version="1.1" id="Ebene_1" x="200" y="200" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M500,400V300v-78.8c0-11.7-9.5-21.3-21.3-21.3H221.2c-11.7,0-21.3,9.5-21.3,21.3V300v100v78.8    c0,11.7,9.5,21.3,21.3,21.3h257.5c11.7,0,21.3-9.5,21.3-21.3V400z"/>
</svg>
<svg version="1.1" id="Ebene_1" x="1352" y="200" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M21.2-0.1C9.5-0.1-0.1,9.5-0.1,21.2v78.8v100v100v100v100v100v78.8c0,11.7,9.5,21.3,21.3,21.3h657.6  c11.7,0,21.3-9.5,21.3-21.3V600V500V400V300V200v-100V21.2c0-11.7-9.5-21.3-21.3-21.3H21.2z M600,200v100v100v100v87.8  c0,6.8-5.5,12.2-12.2,12.2H112.2c-6.8,0-12.2-5.5-12.2-12.2V500V400V300V200v-87.8c0-6.8,5.5-12.2,12.2-12.2h475.6  c6.8,0,12.2,5.5,12.2,12.2V200z"/>
</svg>
<svg version="1.1" id="Ebene_1" x="1352" y="200" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M500,400V300v-78.8c0-11.7-9.5-21.3-21.3-21.3H221.2c-11.7,0-21.3,9.5-21.3,21.3V300v100v78.8    c0,11.7,9.5,21.3,21.3,21.3h257.5c11.7,0,21.3-9.5,21.3-21.3V400z"/>
</svg>
<svg version="1.1" id="Ebene_1" x="200" y="1352" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M21.2-0.1C9.5-0.1-0.1,9.5-0.1,21.2v78.8v100v100v100v100v100v78.8c0,11.7,9.5,21.3,21.3,21.3h657.6  c11.7,0,21.3-9.5,21.3-21.3V600V500V400V300V200v-100V21.2c0-11.7-9.5-21.3-21.3-21.3H21.2z M600,200v100v100v100v87.8  c0,6.8-5.5,12.2-12.2,12.2H112.2c-6.8,0-12.2-5.5-12.2-12.2V500V400V300V200v-87.8c0-6.8,5.5-12.2,12.2-12.2h475.6  c6.8,0,12.2,5.5,12.2,12.2V200z"/>
</svg>
<svg version="1.1" id="Ebene_1" x="200" y="1352" viewBox="0 0 700 700" style="enable-background:new 0 0 700 700;" xml:space="preserve" width="448" height="448" shape-rendering="auto">
<path fill="#000000" d="M500,400V300v-78.8c0-11.7-9.5-21.3-21.3-21.3H221.2c-11.7,0-21.3,9.5-21.3,21.3V300v100v78.8    c0,11.7,9.5,21.3,21.3,21.3h257.5c11.7,0,21.3-9.5,21.3-21.3V400z"/>
</svg>
</svg>

</svg>`;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-x-hidden" style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {/* Gradient Orbs */}
      <motion.div
        className="fixed top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="fixed bottom-1/3 left-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.1, 0.05, 0.1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            {/* Back Button */}
            <motion.button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8 group"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Kembali</span>
            </motion.button>

            <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-4">— IDENTITAS DIGITAL</p>
            <h2 className="text-5xl font-black text-white leading-tight">
              Profil &<br/>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Informasi Kontak
              </span>
            </h2>
          </motion.div>

          {/* Identity Card */}
          <div className="grid grid-cols-2 gap-12">
            {/* Left Side - QR Code */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center justify-center"
            >
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8 space-y-6"
                style={{
                  boxShadow: '0 20px 60px rgba(59, 130, 246, 0.1)'
                }}
                whileHover={{
                  boxShadow: '0 30px 80px rgba(59, 130, 246, 0.15)'
                }}
              >
                <div className="text-center">
                  <h3 className="text-2xl font-black text-white mb-4">Scan QR Code</h3>
                  <p className="text-slate-400 text-sm mb-6">Untuk melihat portofolio lengkap</p>
                </div>
                
                {/* QR Code */}
                <div 
                  className="w-64 h-64 bg-white p-4 rounded-xl"
                  dangerouslySetInnerHTML={{ __html: qrCodeSVG }}
                />
                
                <div className="text-center">
                  <p className="text-cyan-400 text-xs font-semibold">Digital Identity Card</p>
                  <p className="text-slate-500 text-xs mt-1">Portfolio Exhibition 2026</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Personal Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              {/* Profile Header */}
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8"
                whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
              >
                <div className="flex items-center gap-6 mb-6">
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full overflow-hidden"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <img 
                      src="file:///D:/S8/2026%20DESAIN%20PORTOFOLIO/8eb11f777c0135e2a13d328cde95c881.jpg" 
                      alt="Thomas Aruan" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-full flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                  <div>
                    <h3 className="text-3xl font-black text-white">Thomas Sumihar Parlindungan Aruan</h3>
                    <p className="text-cyan-400 font-semibold">
                      {githubProfile?.bio || 'Mahasiswa Informatika'}
                    </p>
                  </div>
                </div>
                
                <p className="text-slate-300 leading-relaxed">
                  Mahasiswa Departemen Informatika dengan passion dalam pengembangan web dan teknologi modern. 
                  Selalu bersemangat untuk belajar dan menciptakan solusi inovatif.
                </p>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h4 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  Informasi Kontak
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">thomas.aruan22@student.uisi.ac.id</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">
                      {githubProfile ? `github.com/${githubProfile.login}` : 'github.com/thomasaruan'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">linkedin.com/in/thomas-aruan</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">
                      {githubProfile?.location || 'Indonesia'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Academic Information */}
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h4 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  Informasi Akademik
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">Mahasiswa (3012210044)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">Departemen Informatika</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">
                      {githubProfile ? `${githubProfile.public_repos} Repository Publik` : 'Multiple Repositories'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">
                      {githubProfile ? `GitHub sejak ${new Date(githubProfile.created_at).getFullYear()}` : 'Active Developer'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Skills & Expertise */}
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h4 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                  <Code className="w-5 h-5 text-cyan-400" />
                  Keahlian
                </h4>
                
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'MongoDB', 'Git', 'Docker', 'JavaScript', 'HTML/CSS', 'Express.js', 'MySQL'].map((skill, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-bold rounded-full"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + idx * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

                          </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          className="max-w-7xl mx-auto px-8 py-16 border-t border-slate-700/30 mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex justify-between items-center text-slate-500 text-xs uppercase tracking-wider">
            <p>DIGITAL IDENTITY</p>
            <p>PORTFOLIO EXHIBITION • 2026</p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
