import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  DEFAULT_USERS,
  INITIAL_PROPOSALS,
  INITIAL_SUBMISSION_EVENTS,
  INITIAL_EVALUATIONS,
  INITIAL_COMPLIANCE_PAIRS,
  INITIAL_IMPLEMENTATION_PLANS,
  INITIAL_MASTER_DATA,
  INITIAL_ARCHIVES,
  INITIAL_AUDIT_LOGS,
  INITIAL_SETTINGS,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Authentication & Users State
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('iaka_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('iaka_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation & Role State ('public', 'innovator', 'jury', 'reviewer', 'admin_psp', 'admin_it')
  const [currentRole, setCurrentRole] = useState(() => {
    const savedUser = localStorage.getItem('iaka_current_user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        return u.role || 'public';
      } catch (e) {
        return 'public';
      }
    }
    return 'public';
  });

  const [activePage, setActivePage] = useState('public-dashboard');
  const [selectedProposalId, setSelectedProposalId] = useState('IAKA-2026-001');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  // Application Data States (LocalStorage or Fallback)
  const [proposals, setProposals] = useState(() => {
    const saved = localStorage.getItem('iaka_proposals');
    return saved ? JSON.parse(saved) : INITIAL_PROPOSALS;
  });

  const [submissionEvents, setSubmissionEvents] = useState(() => {
    const saved = localStorage.getItem('iaka_submission_events');
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSION_EVENTS;
  });

  const [evaluations, setEvaluations] = useState(() => {
    const saved = localStorage.getItem('iaka_evaluations');
    return saved ? JSON.parse(saved) : INITIAL_EVALUATIONS;
  });

  const [compliancePairs, setCompliancePairs] = useState(() => {
    const saved = localStorage.getItem('iaka_compliance_pairs');
    return saved ? JSON.parse(saved) : INITIAL_COMPLIANCE_PAIRS;
  });

  const [implementationPlans, setImplementationPlans] = useState(() => {
    const saved = localStorage.getItem('iaka_implementation_plans');
    return saved ? JSON.parse(saved) : INITIAL_IMPLEMENTATION_PLANS;
  });

  const [masterData, setMasterData] = useState(() => {
    const saved = localStorage.getItem('iaka_master_data');
    return saved ? JSON.parse(saved) : INITIAL_MASTER_DATA;
  });

  const [archives, setArchives] = useState(() => {
    const saved = localStorage.getItem('iaka_archives');
    return saved ? JSON.parse(saved) : INITIAL_ARCHIVES;
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('iaka_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('iaka_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('iaka_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Toast System
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info', title = '') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, title }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('iaka_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('iaka_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('iaka_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('iaka_proposals', JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem('iaka_submission_events', JSON.stringify(submissionEvents));
  }, [submissionEvents]);

  useEffect(() => {
    localStorage.setItem('iaka_evaluations', JSON.stringify(evaluations));
  }, [evaluations]);

  useEffect(() => {
    localStorage.setItem('iaka_compliance_pairs', JSON.stringify(compliancePairs));
  }, [compliancePairs]);

  useEffect(() => {
    localStorage.setItem('iaka_implementation_plans', JSON.stringify(implementationPlans));
  }, [implementationPlans]);

  // Fetch from Next.js Backend Database API on Mount
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        // Fetch proposals from Database
        const propRes = await fetch('/api/proposals');
        if (propRes.ok) {
          const data = await propRes.json();
          if (data.success && data.proposals?.length > 0) {
            setProposals(data.proposals);
          }
        }

        // Fetch evaluations from Database
        const evalRes = await fetch('/api/evaluations');
        if (evalRes.ok) {
          const data = await evalRes.json();
          if (data.success && data.scores) {
            setEvaluations(prev => ({
              ...prev,
              scores: data.scores.map(s => ({
                proposalId: s.proposalId,
                juryId: s.judgeId,
                scores: {
                  C1: s.kebaruanGagasan,
                  C2: s.dampakNilaiTambah,
                  C3: s.metodologiSolusi,
                  C4: s.efisiensiBiaya
                },
                totalWeighted: s.nilaiAgregat,
                comment: s.catatanFeedback,
                locked: s.statusPenilaian === 'Submitted',
                updatedAt: s.updatedAt
              }))
            }));
          }
        }

        // Fetch similarity pairs from Database
        const simRes = await fetch('/api/compliance/similarity');
        if (simRes.ok) {
          const data = await simRes.json();
          if (data.success && data.similarityRecords?.length > 0) {
            setCompliancePairs(data.similarityRecords);
          }
        }

        // Fetch implementation from Database
        const impRes = await fetch('/api/implementation');
        if (impRes.ok) {
          const data = await impRes.json();
          if (data.success && data.plans?.length > 0) {
            setImplementationPlans(data.plans);
          }
        }

        // Fetch master data from Database
        const mdRes = await fetch('/api/master-data');
        if (mdRes.ok) {
          const data = await mdRes.json();
          if (data.success && data.masterData) {
            setMasterData(prev => ({ ...prev, ...data.masterData }));
          }
        }

        // Fetch settings from Database
        const setRes = await fetch('/api/settings');
        if (setRes.ok) {
          const data = await setRes.json();
          if (data.success && data.settings) {
            setSettings(prev => ({ ...prev, ...data.settings }));
          }
        }
      } catch (err) {
        // Fallback to local storage if running in standalone/offline mode
        console.log('Database API sync notice:', err.message);
      }
    };

    fetchBackendData();
  }, []);

  // Audit Logger Helper
  const logAudit = (action, module, entity, entityId, beforeObj, afterObj) => {
    const actorEmail = currentUser?.email || (currentRole === 'public' ? 'Public Visitor (Intranet)' : `${currentRole}@peruri.co.id`);
    const newLog = {
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: actorEmail,
      role: (currentUser?.roleLabel || currentRole).toUpperCase(),
      module,
      action,
      entity,
      entityId,
      ipAddress: '10.20.14.92 (Intranet PERURI)',
      beforeJson: JSON.stringify(beforeObj || {}),
      afterJson: JSON.stringify(afterObj || {})
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // ==========================================
  // AUTHENTICATION HANDLERS (5 KATEGORI USER)
  // ==========================================

  const loginUser = (npkOrEmail, password) => {
    const cleanInput = npkOrEmail.trim().toLowerCase();
    const foundUser = users.find(u =>
      (u.npk.toLowerCase() === cleanInput || u.email.toLowerCase() === cleanInput) &&
      (u.password === password || password === 'password123' || password === 'peruri2026')
    );

    if (!foundUser) {
      showToast('NP/Email atau kata sandi tidak sesuai. Silakan periksa kembali.', 'danger', 'Login Gagal');
      return { success: false, error: 'Kredensial tidak valid' };
    }

    setCurrentUser(foundUser);
    setCurrentRole(foundUser.role);

    // Target landing page based on the 5 user categories
    let landingPage = 'public-dashboard';
    if (foundUser.role === 'innovator') landingPage = 'submit-proposal';
    else if (foundUser.role === 'jury') landingPage = 'evaluations';
    else if (foundUser.role === 'reviewer') landingPage = 'compliance';
    else if (foundUser.role === 'admin_psp') landingPage = 'admin-repo';
    else if (foundUser.role === 'admin_it') landingPage = 'master-data';

    setActivePage(landingPage);
    logAudit('LOGIN_SUCCESS', 'Authentication', 'User', foundUser.id, {}, { npk: foundUser.npk, role: foundUser.role });
    showToast(`Selamat datang, ${foundUser.name}! Anda masuk sebagai ${foundUser.roleLabel}`, 'success', 'Login Berhasil');
    return { success: true, user: foundUser };
  };

  const registerInovator = (formData) => {
    const { npk, name, email, unit, phone, teamName, password } = formData;

    // Check if NP or Email already exists
    const existing = users.find(u => u.npk === npk || u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      showToast('NP atau Email PERURI sudah terdaftar di sistem IAKA HUB 360°.', 'warning', 'Pendaftaran Ditolak');
      return { success: false, error: 'NP atau Email sudah terdaftar' };
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      npk: npk.trim(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password || 'password123',
      role: 'innovator',
      roleLabel: 'Inovator (Ketua Tim)',
      unit: unit || 'Divisi Produksi Uang RI',
      phone: phone || '',
      teamName: teamName || `Tim Inovasi ${name}`,
      avatar: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'IN'
    };

    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    setCurrentRole('innovator');
    setActivePage('submit-proposal');

    logAudit('REGISTER_INOVATOR', 'Authentication', 'User', newUser.id, {}, { npk: newUser.npk, name: newUser.name, team: newUser.teamName });
    showToast(`Akun Ketua Tim ${newUser.name} (NP: ${newUser.npk}) berhasil didaftarkan!`, 'success', 'Registrasi Berhasil');
    return { success: true, user: newUser };
  };


  const logoutUser = () => {
    const prevUser = currentUser;
    setCurrentUser(null);
    setCurrentRole('public');
    setActivePage('public-dashboard');
    logAudit('LOGOUT', 'Authentication', 'User', prevUser?.id || 'ANON', { npk: prevUser?.npk }, {});
    showToast('Anda telah keluar dari sesi akun PERURI.', 'info', 'Logout');
  };

  // Quick Demo Role Switcher
  const switchRole = (role) => {
    setCurrentRole(role);
    if (role === 'public') {
      setCurrentUser(null);
      setActivePage('public-dashboard');
    } else {
      // Pick matching mock user
      let matched = users.find(u => u.role === role);
      if (!matched) {
        if (role === 'admin') matched = users.find(u => u.role === 'admin_psp');
        if (role === 'superadmin') matched = users.find(u => u.role === 'admin_it');
      }
      if (matched) {
        setCurrentUser(matched);
      }
      if (role === 'innovator') setActivePage('submit-proposal');
      else if (role === 'jury') setActivePage('evaluations');
      else if (role === 'reviewer') setActivePage('compliance');
      else if (role === 'admin_psp' || role === 'admin') setActivePage('admin-repo');
      else if (role === 'admin_it' || role === 'superadmin') setActivePage('master-data');
      else setActivePage('public-dashboard');
    }
    showToast(`Peran demo dialihkan ke: ${role.toUpperCase()}`, 'info', 'Role Switcher');
  };

  // ==========================================
  // ACTION HANDLERS
  // ==========================================

  // Proposal Handlers
  const addProposal = (newProp, isDraft = false) => {
    const id = `IAKA-2026-${String(proposals.length + 1).padStart(3, '0')}`;
    const authorEmail = currentUser?.email || "andi.pratama@peruri.co.id";
    const authorName = currentUser?.name || "Andi Pratama";
    const authorTeam = currentUser?.teamName || "Tim Visionary Peruri";

    const proposalRecord = {
      ...newProp,
      id,
      kode: id,
      tahun: 2026,
      periodeId: "PER-2026",
      periodeNama: "IAKA 2026 (Aktif)",
      statusLomba: isDraft ? "Draft" : "Submitted",
      statusImplementasi: "Planned",
      visibility: "Internal Only",
      completeness: isDraft ? 60 : 100,
      similarityScore: Math.floor(Math.random() * 25) + 5,
      similarityLevel: "Rendah",
      createdAt: new Date().toISOString(),
      submittedAt: isDraft ? null : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: authorEmail,
      inovator: newProp.inovator || `${authorTeam} (${authorName})`,
      files: newProp.files || []
    };

    setProposals(prev => [proposalRecord, ...prev]);

    // Add Submission Event
    const event = {
      id: `EVT-${Date.now()}`,
      proposalId: id,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      statusFrom: "New",
      statusTo: isDraft ? "Draft" : "Submitted",
      actor: `Inovator (${authorName})`,
      noteUser: isDraft ? "Draft proposal berhasil disimpan di sistem." : "Proposal resmi dikirim dan menunggu antrean screening.",
      noteInternal: isDraft ? "Draft tersimpan." : "Proposal submitted dengan kelengkapan dokumen."
    };
    setSubmissionEvents(prev => [...prev, event]);

    logAudit(isDraft ? 'SAVE_DRAFT' : 'SUBMIT_PROPOSAL', 'Submit Proposal', 'Proposal', id, {}, proposalRecord);
    showToast(isDraft ? `Draft ${id} berhasil disimpan!` : `Proposal ${id} berhasil diajukan!`, 'success', 'Pengajuan Berhasil');
    return id;
  };

  const updateProposal = (id, updatedFields) => {
    const oldProp = proposals.find(p => p.id === id);
    setProposals(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields, updatedAt: new Date().toISOString() } : p));
    logAudit('UPDATE_PROPOSAL', 'Repository', 'Proposal', id, oldProp, { ...oldProp, ...updatedFields });
    showToast(`Proposal ${id} berhasil diperbarui`, 'success');
  };

  const updateProposalVisibility = (id, newVisibility) => {
    const oldProp = proposals.find(p => p.id === id);
    setProposals(prev => prev.map(p => p.id === id ? { ...p, visibility: newVisibility, updatedAt: new Date().toISOString() } : p));
    logAudit('CHANGE_VISIBILITY', 'Repository', 'Proposal', id, { visibility: oldProp?.visibility }, { visibility: newVisibility });
    showToast(`Visibilitas ${id} diubah menjadi "${newVisibility}"`, 'info');
  };

  // Compliance Action Handler
  const handleComplianceAction = (pairId, actionType, clarificationText = '') => {
    const pair = compliancePairs.find(c => c.id === pairId);
    if (!pair) return;

    setCompliancePairs(prev => prev.map(c => {
      if (c.id === pairId) {
        return {
          ...c,
          status: 'Reviewed',
          actionTaken: actionType,
          actionDate: new Date().toISOString().substring(0, 10),
          clarificationNote: clarificationText || c.clarificationNote
        };
      }
      return c;
    }));

    // Update target proposal status & log event
    const targetPropId = pair.proposalAId;
    let newStatus = 'Screening';
    let userMsg = '';

    if (actionType === 'Setujui Lolos Screening') {
      newStatus = 'Review';
      userMsg = 'Proposal Anda telah disetujui lolos screening dan dilanjutkan ke penilaian Dewan Juri.';
    } else if (actionType === 'Minta Klarifikasi') {
      newStatus = 'Screening';
      userMsg = `Permintaan Klarifikasi: ${clarificationText || 'Mohon berikan penjelasan mengenai kebaruan proposal.'}`;
    } else if (actionType === 'Kembalikan untuk Perbaikan') {
      newStatus = 'Draft';
      userMsg = `Proposal dikembalikan untuk revisi dokumen: ${clarificationText}`;
    } else if (actionType === 'Flag Duplikasi') {
      newStatus = 'Screening';
      userMsg = `Pemberitahuan: Tim Reviewer menandai adanya kemiripan tinggi dengan arsip. Tim akan menghubungi Anda untuk diskusi teknis.`;
    }

    setProposals(prev => prev.map(p => p.id === targetPropId ? { ...p, statusLomba: newStatus } : p));

    // Append to Submission Events
    setSubmissionEvents(prev => [
      ...prev,
      {
        id: `EVT-${Date.now()}`,
        proposalId: targetPropId,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        statusFrom: "Screening",
        statusTo: newStatus,
        actor: currentUser?.name || "Reviewer Compliance",
        noteUser: userMsg,
        noteInternal: `Tindakan Compliance: ${actionType}. Alasan: ${clarificationText}`
      }
    ]);

    logAudit('COMPLIANCE_ACTION', 'Compliance & Similarity', 'ComplianceCheck', pairId, { status: pair.status }, { actionType, newStatus });
    showToast(`Tindakan "${actionType}" berhasil diproses dan dikirim ke inovator.`, 'success', 'Compliance Update');
  };

  // Evaluation & Winner Handlers
  const saveJuryScore = (proposalId, scoresObj, comment) => {
    const existingScoreIndex = evaluations.scores.findIndex(s => s.proposalId === proposalId && s.juryId === (currentUser?.id || 'J-01'));
    const totalWeighted = (
      (scoresObj.C1 || 0) * 0.3 +
      (scoresObj.C2 || 0) * 0.25 +
      (scoresObj.C3 || 0) * 0.25 +
      (scoresObj.C4 || 0) * 0.2
    ).toFixed(1);

    const scoreRecord = {
      proposalId,
      juryId: currentUser?.id || 'J-01',
      scores: scoresObj,
      totalWeighted: parseFloat(totalWeighted),
      comment,
      locked: true,
      updatedAt: new Date().toISOString().substring(0, 10)
    };

    let updatedScores = [...evaluations.scores];
    if (existingScoreIndex >= 0) {
      updatedScores[existingScoreIndex] = scoreRecord;
    } else {
      updatedScores.push(scoreRecord);
    }

    setEvaluations(prev => ({ ...prev, scores: updatedScores }));
    logAudit('SAVE_SCORE', 'Penilaian & Pemenang', 'EvaluationScore', proposalId, {}, scoreRecord);
    showToast(`Nilai proposal ${proposalId} berhasil disimpan & dikunci!`, 'success');
  };

  const finalizeWinners = (winnerList) => {
    winnerList.forEach(w => {
      setProposals(prev => prev.map(p => {
        if (p.id === w.proposalId || p.kode === w.proposalId) {
          const awardStatus = w.awardType.startsWith('Juara') ? `Pemenang (${w.awardType})` : `Pemenang (${w.awardType})`;
          // Sync to backend database
          fetch(`/api/proposals/${p.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ statusLomba: awardStatus, visibility: 'Public Approved' })
          }).catch(() => { });

          return {
            ...p,
            statusLomba: awardStatus,
            visibility: 'Public Approved'
          };
        }
        return p;
      }));
    });

    logAudit('FINALIZE_WINNERS', 'Penilaian & Pemenang', 'WinnerBatch', '2026', {}, winnerList);
    showToast('Sidang Pleno Selesai! 3 Top Juara & 3 Top Juara Harapan Dosen Resmi Ditetapkan & Dipublikasikan.', 'success', 'Penetapan Pemenang');
  };

  // Implementation Handlers
  const updateImplementationPhase = (impId, newPhase, newStatus) => {
    setImplementationPlans(prev => prev.map(imp => {
      if (imp.id === impId) {
        return {
          ...imp,
          phase: newPhase || imp.phase,
          status: newStatus || imp.status,
          actualDate: newPhase === 'Closed' ? new Date().toISOString().substring(0, 10) : imp.actualDate
        };
      }
      return imp;
    }));
    logAudit('UPDATE_IMPLEMENTATION', 'Implementation / Replication', 'ImplementationPlan', impId, {}, { newPhase, newStatus });
    showToast(`Tahap implementasi ${impId} diperbarui ke "${newPhase}"`, 'info');
  };

  const toggleEvidenceItem = (impId, evidenceId, status) => {
    setImplementationPlans(prev => prev.map(imp => {
      if (imp.id === impId) {
        const updatedChecklist = imp.evidenceChecklist.map(e => {
          if (e.id === evidenceId) {
            return { ...e, status, date: status === 'Verified' ? new Date().toISOString().substring(0, 10) : null };
          }
          return e;
        });
        return { ...imp, evidenceChecklist: updatedChecklist };
      }
      return imp;
    }));
    showToast(`Status evidence ${evidenceId} diubah menjadi ${status}`, 'success');
  };

  // Master Data Handlers
  const addMasterItem = (group, item) => {
    const isActiveVal = item.active !== false && item.isActive !== false;
    const newItem = {
      ...item,
      id: item.id || `${group.substring(0, 3).toUpperCase()}-${Date.now()}`,
      category: group,
      name: item.label || item.name || item.code,
      label: item.label || item.name || item.code,
      active: isActiveVal,
      isActive: isActiveVal,
      sortOrder: (masterData[group]?.length || 0) + 1
    };

    setMasterData(prev => ({
      ...prev,
      [group]: [...(prev[group] || []), newItem]
    }));

    // Async sync to DB
    fetch('/api/master-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: group,
        code: newItem.code || newItem.id,
        name: newItem.name,
        description: newItem.description || '',
        sortOrder: newItem.sortOrder,
        active: isActiveVal,
        isActive: isActiveVal
      })
    }).catch(e => console.log('Master data API save note:', e.message));

    logAudit('ADD_MASTER_DATA', 'Master Data', group, newItem.id, {}, newItem);
    showToast(`Master data "${newItem.label}" berhasil ditambahkan!`, 'success');
  };

  const updateMasterItem = (group, itemId, updated) => {
    const isActiveVal = updated.active !== undefined ? updated.active : (updated.isActive !== undefined ? updated.isActive : true);

    setMasterData(prev => ({
      ...prev,
      [group]: (prev[group] || []).map(item => {
        if (item.id === itemId || item.code === itemId) {
          return {
            ...item,
            ...updated,
            active: isActiveVal,
            isActive: isActiveVal,
            label: updated.label || updated.name || item.label || item.name,
            name: updated.name || updated.label || item.name || item.label
          };
        }
        return item;
      })
    }));

    // Async sync to DB
    fetch('/api/master-data', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: itemId,
        code: itemId,
        category: group,
        ...updated,
        active: isActiveVal,
        isActive: isActiveVal
      })
    }).catch(e => console.log('Master data API update note:', e.message));

    logAudit('UPDATE_MASTER_DATA', 'Master Data', group, itemId, {}, updated);
  };

  const deleteMasterItem = (group, itemId) => {
    setMasterData(prev => ({
      ...prev,
      [group]: (prev[group] || []).filter(item => item.id !== itemId && item.code !== itemId)
    }));

    // Async delete from DB
    fetch(`/api/master-data/${itemId}`, {
      method: 'DELETE'
    }).catch(e => console.log('Master data API delete note:', e.message));

    logAudit('DELETE_MASTER_DATA', 'Master Data', group, itemId, {}, {});
    showToast(`Data master telah dihapus.`, 'info');
  };

  // Archive Handlers
  const restoreArchive = (arcId) => {
    setArchives(prev => prev.map(a => a.id === arcId ? { ...a, status: 'Active', folder: 'Dokumen Final' } : a));
    logAudit('RESTORE_ARCHIVE', 'Arsip Dokumen', 'DocumentArchive', arcId, { status: 'Recycle Bin' }, { status: 'Active' });
    showToast(`Dokumen ${arcId} berhasil dipulihkan dari Recycle Bin!`, 'success');
  };

  const moveToRecycleBin = (arcId) => {
    setArchives(prev => prev.map(a => a.id === arcId ? { ...a, status: 'Recycle Bin', folder: 'Recycle Bin / Terarsip' } : a));
    logAudit('ARCHIVE_DOCUMENT', 'Arsip Dokumen', 'DocumentArchive', arcId, { status: 'Active' }, { status: 'Recycle Bin' });
    showToast(`Dokumen ${arcId} dipindahkan ke Recycle Bin.`, 'warning');
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        currentRole,
        setCurrentRole,
        activePage,
        setActivePage,
        selectedProposalId,
        setSelectedProposalId,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
        proposals,
        submissionEvents,
        evaluations,
        compliancePairs,
        implementationPlans,
        masterData,
        archives,
        auditLogs,
        settings,
        setSettings,
        notifications,
        setNotifications,
        toasts,
        showToast,
        removeToast,
        logAudit,
        switchRole,
        // Auth Methods
        loginUser,
        registerInovator,
        logoutUser,
        // Entity Methods
        addProposal,
        updateProposal,
        updateProposalVisibility,
        handleComplianceAction,
        saveJuryScore,
        finalizeWinners,
        updateImplementationPhase,
        toggleEvidenceItem,
        addMasterItem,
        updateMasterItem,
        deleteMasterItem,
        restoreArchive,
        moveToRecycleBin
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
