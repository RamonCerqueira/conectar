# Catálogo de eventos e chamadas de frontend

Extração AST completa das fontes; ocorrência estática não comprova execução.

| ID | Arquivo:linha | Evento | Responsável | Handler |
|---|---|---|---|---|
| UI-0001 | apps/frontend/src/components/chat/chat-floating-dock.tsx:344 | onClick | ChatFloatingDock | `{() => {                 setIsOpen(true);                 setIsMinimized(false);               }}` |
| UI-0002 | apps/frontend/src/components/chat/chat-floating-dock.tsx:395 | onClick | ChatFloatingDock | `{() => setIsMinimized(!isMinimized)}` |
| UI-0003 | apps/frontend/src/components/chat/chat-floating-dock.tsx:417 | onClick | ChatFloatingDock | `{() => setIsMinimized(!isMinimized)}` |
| UI-0004 | apps/frontend/src/components/chat/chat-floating-dock.tsx:428 | onClick | ChatFloatingDock | `{() => setIsOpen(false)}` |
| UI-0005 | apps/frontend/src/components/chat/chat-floating-dock.tsx:456 | onChange | ChatFloatingDock | `{(e) => setBusca(e.target.value)}` |
| UI-0006 | apps/frontend/src/components/chat/chat-floating-dock.tsx:466 | onClick | ChatFloatingDock | `{() => setFiltro(f)}` |
| UI-0007 | apps/frontend/src/components/chat/chat-floating-dock.tsx:500 | onClick | ChatFloatingDock | `{() => setContatoSelecionado(contato)}` |
| UI-0008 | apps/frontend/src/components/chat/chat-floating-dock.tsx:695 | onChange | ChatFloatingDock | `{(e) =>                                 setPacienteEncaminhamento(e.target.value)                               }` |
| UI-0009 | apps/frontend/src/components/chat/chat-floating-dock.tsx:711 | onClick | ChatFloatingDock | `{() => {                                 const p = pacientesEncaminhamento.find(                                   (p) => p.id === pacienteEncaminhamento,                                 );                                 if (p)                      ` |
| UI-0010 | apps/frontend/src/components/chat/chat-floating-dock.tsx:728 | onClick | ChatFloatingDock | `{() => handleEnviarMensagem(frase)}` |
| UI-0011 | apps/frontend/src/components/chat/chat-floating-dock.tsx:745 | onChange | ChatFloatingDock | `{(e) => setNovaMensagem(e.target.value)}` |
| UI-0012 | apps/frontend/src/components/chat/chat-floating-dock.tsx:746 | onKeyDown | ChatFloatingDock | `{(e) => {                             if (e.key === "Enter" && !e.shiftKey) {                               e.preventDefault();                               handleEnviarMensagem();                             }                           }}` |
| UI-0013 | apps/frontend/src/components/chat/chat-floating-dock.tsx:758 | onClick | ChatFloatingDock | `{() => handleEnviarMensagem()}` |
| UI-0014 | apps/frontend/src/components/layout/app-header.tsx:181 | onClick | AppHeader | `{async () => {               await syncOfflineProntuarios();               setPendingSyncCount(getOfflineProntuarios().length);             }}` |
| UI-0015 | apps/frontend/src/components/layout/app-header.tsx:197 | onClick | AppHeader | `{() => router.push("/agenda")}` |
| UI-0016 | apps/frontend/src/components/layout/app-header.tsx:209 | onClick | AppHeader | `{() => setTotemModalOpen(true)}` |
| UI-0017 | apps/frontend/src/components/layout/app-header.tsx:225 | onClick | AppHeader | `{() => {             const btn = document.getElementById("btn-chat-flutuante");             if (btn) btn.click();           }}` |
| UI-0018 | apps/frontend/src/components/layout/app-header.tsx:246 | onClick | AppHeader | `{() => setNotifOpen(!notifOpen)}` |
| UI-0019 | apps/frontend/src/components/layout/app-header.tsx:261 | onClick | AppHeader | `{() => setNotifOpen(false)}` |
| UI-0020 | apps/frontend/src/components/layout/app-header.tsx:275 | onClick | AppHeader | `{() => setNotifOpen(false)}` |
| UI-0021 | apps/frontend/src/components/layout/app-header.tsx:303 | onClick | AppHeader | `{() => setTheme(theme === "dark" ? "light" : "dark")}` |
| UI-0022 | apps/frontend/src/components/layout/app-header.tsx:322 | onClick | AppHeader | `{() => setMenuOpen(!menuOpen)}` |
| UI-0023 | apps/frontend/src/components/layout/app-header.tsx:338 | onClick | AppHeader | `{() => setMenuOpen(false)}` |
| UI-0024 | apps/frontend/src/components/layout/app-header.tsx:357 | onClick | AppHeader | `{() => {                       setMenuOpen(false);                       router.push("/perfil");                     }}` |
| UI-0025 | apps/frontend/src/components/layout/app-header.tsx:369 | onClick | AppHeader | `{() => {                       setMenuOpen(false);                       handleLogout();                     }}` |
| UI-0026 | apps/frontend/src/components/layout/app-header.tsx:395 | onClick | AppHeader | `{() => setTotemModalOpen(false)}` |
| UI-0027 | apps/frontend/src/components/layout/app-header.tsx:405 | onClick | AppHeader | `{() => setTotemModalOpen(false)}` |
| UI-0028 | apps/frontend/src/components/layout/app-sidebar.tsx:251 | onClick | NavItemComponent | `{() => setOpen(!open)}` |
| UI-0029 | apps/frontend/src/components/layout/app-sidebar.tsx:352 | onClick | AppSidebar | `{toggleCollapse}` |
| UI-0030 | apps/frontend/src/components/legacy-payroll-links.tsx:10 | onChange | LegacyPayrollLinks | `{e=>setChosen({...chosen,[row.id]:e.target.value})}` |
| UI-0031 | apps/frontend/src/components/legacy-payroll-links.tsx:10 | onChange | LegacyPayrollLinks | `{e=>setMonth({...month,[row.id]:e.target.value})}` |
| UI-0032 | apps/frontend/src/components/legacy-payroll-links.tsx:10 | onClick | LegacyPayrollLinks | `{async()=>{setBusy(row.id);try{await api.put(`/financeiro/${row.id}`,{colaboradorId:chosen[row.id],referencia:month[row.id] \|\| row.referencia});await load();toast.success('Holerite vinculado à conta do colaborador.');}catch{toast.error('Não foi possí` |
| UI-0033 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:112 | onClick | AgendaGrid | `{() => setView("dia")}` |
| UI-0034 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:121 | onClick | AgendaGrid | `{() => setView("semana")}` |
| UI-0035 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:130 | onClick | AgendaGrid | `{() => setView("mes")}` |
| UI-0036 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:139 | onClick | AgendaGrid | `{onOpenCreateModal}` |
| UI-0037 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:172 | onDragOver | AgendaGrid | `{(e) => handleDragOver(e, slot, "2026-06-26")}` |
| UI-0038 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:173 | onDragLeave | AgendaGrid | `{handleDragLeave}` |
| UI-0039 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:174 | onDrop | AgendaGrid | `{(e) => handleDrop(e, slot, "2026-06-26")}` |
| UI-0040 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:179 | onClick | AgendaGrid | `{() => onSelectSlot(ag)}` |
| UI-0041 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:215 | onClick | AgendaGrid | `{() => onOpenCreateModalWithSlot?.(slot, "2026-06-26")}` |
| UI-0042 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:273 | onDragOver | AgendaGrid | `{(e) => handleDragOver(e, slot, dia.dataStr)}` |
| UI-0043 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:274 | onDragLeave | AgendaGrid | `{handleDragLeave}` |
| UI-0044 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:275 | onDrop | AgendaGrid | `{(e) => handleDrop(e, slot, dia.dataStr)}` |
| UI-0045 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:279 | onClick | AgendaGrid | `{() => onSelectSlot(ag)}` |
| UI-0046 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:296 | onClick | AgendaGrid | `{() => onOpenCreateModalWithSlot?.(slot, dia.dataStr)}` |
| UI-0047 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:337 | onDragOver | AgendaGrid | `{(e) => handleDragOver(e, "09:00", day.dataStr)}` |
| UI-0048 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:338 | onDragLeave | AgendaGrid | `{handleDragLeave}` |
| UI-0049 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:339 | onDrop | AgendaGrid | `{(e) => handleDrop(e, "09:00", day.dataStr)}` |
| UI-0050 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:362 | onClick | AgendaGrid | `{() => onSelectSlot(ag)}` |
| UI-0051 | apps/frontend/src/components/pages/agenda/agenda-grid.tsx:378 | onClick | AgendaGrid | `{() => onOpenCreateModalWithSlot?.("09:00", day.dataStr)}` |
| UI-0052 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:137 | onClick | AgendamentoModal | `{onClose}` |
| UI-0053 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:157 | onClick | AgendamentoModal | `{onClose}` |
| UI-0054 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:165 | onSubmit | AgendamentoModal | `{handleSubmit}` |
| UI-0055 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:174 | onChange | AgendamentoModal | `{(e) => {                     setPacienteId(e.target.value);                     setPacienteNome(                       pacientes.find((p) => p.id === e.target.value)?.nome \|\|                         "",                     );                   }}` |
| UI-0056 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:199 | onChange | AgendamentoModal | `{(e) => setProfId(e.target.value)}` |
| UI-0057 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:216 | onChange | AgendamentoModal | `{(e) => setSalaId(e.target.value)}` |
| UI-0058 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:238 | onChange | AgendamentoModal | `{(e) => setDataHora(e.target.value)}` |
| UI-0059 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:249 | onChange | AgendamentoModal | `{(e) => setTipoAtend(e.target.value)}` |
| UI-0060 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:267 | onChange | AgendamentoModal | `{(e) => setDuracao(Number(e.target.value))}` |
| UI-0061 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:277 | onChange | AgendamentoModal | `{(e) => setRecorrente(e.target.checked)}` |
| UI-0062 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:290 | onChange | AgendamentoModal | `{(e) =>                         setNumSemanas(parseInt(e.target.value) \|\| 2)                       }` |
| UI-0063 | apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:306 | onClick | AgendamentoModal | `{onClose}` |
| UI-0064 | apps/frontend/src/components/pages/agenda/profissionais-filter.tsx:30 | onClick | ProfissionaisFilter | `{() => onSelectProf("TODOS")}` |
| UI-0065 | apps/frontend/src/components/pages/agenda/profissionais-filter.tsx:48 | onDragStart | ProfissionaisFilter | `{(e) => {               e.dataTransfer.setData("text/plain", JSON.stringify({ type: "professional", item: prof }));             }}` |
| UI-0066 | apps/frontend/src/components/pages/agenda/profissionais-filter.tsx:51 | onClick | ProfissionaisFilter | `{() => onSelectProf(prof.id)}` |
| UI-0067 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:22 | onClick | SlotDetailsModal | `{onClose}` |
| UI-0068 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:39 | onClick | SlotDetailsModal | `{onClose}` |
| UI-0069 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:50 | onClick | SlotDetailsModal | `{() => onStatusChange(selectedSlot.id, "PRESENTE")}` |
| UI-0070 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:56 | onClick | SlotDetailsModal | `{() => onStatusChange(selectedSlot.id, "FALTOU")}` |
| UI-0071 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:62 | onClick | SlotDetailsModal | `{() => onStatusChange(selectedSlot.id, "CONFIRMADO")}` |
| UI-0072 | apps/frontend/src/components/pages/agenda/slot-details-modal.tsx:68 | onClick | SlotDetailsModal | `{() => onStatusChange(selectedSlot.id, "CANCELADO")}` |
| UI-0073 | apps/frontend/src/components/pages/agenda/wait-list.tsx:31 | onDragStart | WaitList | `{(e) => {               e.dataTransfer.setData("text/plain", JSON.stringify({ type: "patient", item: wait }));             }}` |
| UI-0074 | apps/frontend/src/components/pages/agenda/wait-list.tsx:43 | onClick | WaitList | `{() => onAllocate?.(wait)}` |
| UI-0075 | apps/frontend/src/components/pages/agenda-page.tsx:325 | onSelectProf | AgendaPage | `{(p) => setSelectedProf(p)}` |
| UI-0076 | apps/frontend/src/components/pages/agenda-page.tsx:330 | onAllocate | AgendaPage | `{(item) => {             setInitialPacienteNome(item.nome);             setInitialProfId(               selectedProf !== "TODOS"                 ? selectedProf                 : profissionais[0]?.id \|\| "",             );             setInitialDataHor` |
| UI-0077 | apps/frontend/src/components/pages/agenda-page.tsx:348 | onSelectSlot | AgendaPage | `{(ag) => setSelectedSlot(ag)}` |
| UI-0078 | apps/frontend/src/components/pages/agenda-page.tsx:349 | onOpenCreateModal | AgendaPage | `{handleOpenCreateModal}` |
| UI-0079 | apps/frontend/src/components/pages/agenda-page.tsx:350 | onDropItem | AgendaPage | `{handleDropItem}` |
| UI-0080 | apps/frontend/src/components/pages/agenda-page.tsx:351 | onOpenCreateModalWithSlot | AgendaPage | `{handleOpenCreateModalWithSlot}` |
| UI-0081 | apps/frontend/src/components/pages/agenda-page.tsx:357 | onClose | AgendaPage | `{() => setSelectedSlot(null)}` |
| UI-0082 | apps/frontend/src/components/pages/agenda-page.tsx:358 | onStatusChange | AgendaPage | `{handleStatusChange}` |
| UI-0083 | apps/frontend/src/components/pages/agenda-page.tsx:364 | onClose | AgendaPage | `{() => setIsModalOpen(false)}` |
| UI-0084 | apps/frontend/src/components/pages/agenda-page.tsx:369 | onSubmit | AgendaPage | `{handleCreateAgendamento}` |
| UI-0085 | apps/frontend/src/components/pages/agenda-page.tsx:378 | onClick | AgendaPage | `{() => setIsCheckoutOpen(false)}` |
| UI-0086 | apps/frontend/src/components/pages/agenda-page.tsx:399 | onClick | AgendaPage | `{() => setIsCheckoutOpen(false)}` |
| UI-0087 | apps/frontend/src/components/pages/agenda-page.tsx:416 | onChange | AgendaPage | `{(e) => setCheckoutValor(e.target.value)}` |
| UI-0088 | apps/frontend/src/components/pages/agenda-page.tsx:428 | onChange | AgendaPage | `{(e) => setCheckoutForma(e.target.value)}` |
| UI-0089 | apps/frontend/src/components/pages/agenda-page.tsx:447 | onChange | AgendaPage | `{(e) => setCheckoutConta(e.target.value)}` |
| UI-0090 | apps/frontend/src/components/pages/agenda-page.tsx:475 | onClick | AgendaPage | `{handleConfirmPendente}` |
| UI-0091 | apps/frontend/src/components/pages/agenda-page.tsx:482 | onClick | AgendaPage | `{handleConfirmPago}` |
| UI-0092 | apps/frontend/src/components/pages/arquivos-page.tsx:194 | onClick | ArquivosPage | `{() => setIsModalOpen(true)}` |
| UI-0093 | apps/frontend/src/components/pages/arquivos-page.tsx:213 | onChange | ArquivosPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0094 | apps/frontend/src/components/pages/arquivos-page.tsx:222 | onClick | ArquivosPage | `{() => setActiveCategory(cat)}` |
| UI-0095 | apps/frontend/src/components/pages/arquivos-page.tsx:287 | onClick | ArquivosPage | `{() => handleDownload(arq)}` |
| UI-0096 | apps/frontend/src/components/pages/arquivos-page.tsx:296 | onClick | ArquivosPage | `{() => handleDelete(arq.id, arq.nome)}` |
| UI-0097 | apps/frontend/src/components/pages/arquivos-page.tsx:318 | onClick | ArquivosPage | `{() => !uploading && setIsModalOpen(false)}` |
| UI-0098 | apps/frontend/src/components/pages/arquivos-page.tsx:336 | onClick | ArquivosPage | `{() => !uploading && setIsModalOpen(false)}` |
| UI-0099 | apps/frontend/src/components/pages/arquivos-page.tsx:345 | onSubmit | ArquivosPage | `{handleUploadSubmit}` |
| UI-0100 | apps/frontend/src/components/pages/arquivos-page.tsx:350 | onChange | ArquivosPage | `{(e) => setPacienteId(e.target.value)}` |
| UI-0101 | apps/frontend/src/components/pages/arquivos-page.tsx:370 | onChange | ArquivosPage | `{(e) => setNomeArq(e.target.value)}` |
| UI-0102 | apps/frontend/src/components/pages/arquivos-page.tsx:379 | onChange | ArquivosPage | `{(e) => setTipo(e.target.value)}` |
| UI-0103 | apps/frontend/src/components/pages/arquivos-page.tsx:398 | onChange | ArquivosPage | `{handleFileChange}` |
| UI-0104 | apps/frontend/src/components/pages/arquivos-page.tsx:402 | onClick | ArquivosPage | `{() => fileInputRef.current?.click()}` |
| UI-0105 | apps/frontend/src/components/pages/arquivos-page.tsx:437 | onClick | ArquivosPage | `{() => setIsModalOpen(false)}` |
| UI-0106 | apps/frontend/src/components/pages/colaboradores-page.tsx:253 | onClick | ColaboradoresPage | `{() => setIsNewModalOpen(true)}` |
| UI-0107 | apps/frontend/src/components/pages/colaboradores-page.tsx:272 | onChange | ColaboradoresPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0108 | apps/frontend/src/components/pages/colaboradores-page.tsx:281 | onClick | ColaboradoresPage | `{() => setActiveRoleFilter(role)}` |
| UI-0109 | apps/frontend/src/components/pages/colaboradores-page.tsx:394 | onClick | ColaboradoresPage | `{() => openEditModal(colab)}` |
| UI-0110 | apps/frontend/src/components/pages/colaboradores-page.tsx:401 | onClick | ColaboradoresPage | `{() => toggleStatus(colab)}` |
| UI-0111 | apps/frontend/src/components/pages/colaboradores-page.tsx:428 | onClick | ColaboradoresPage | `{() => setIsNewModalOpen(false)}` |
| UI-0112 | apps/frontend/src/components/pages/colaboradores-page.tsx:448 | onClick | ColaboradoresPage | `{() => setIsNewModalOpen(false)}` |
| UI-0113 | apps/frontend/src/components/pages/colaboradores-page.tsx:455 | onSubmit | ColaboradoresPage | `{handleCreate}` |
| UI-0114 | apps/frontend/src/components/pages/colaboradores-page.tsx:466 | onChange | ColaboradoresPage | `{(e) => setNome(e.target.value)}` |
| UI-0115 | apps/frontend/src/components/pages/colaboradores-page.tsx:478 | onChange | ColaboradoresPage | `{(e) => setEmail(e.target.value)}` |
| UI-0116 | apps/frontend/src/components/pages/colaboradores-page.tsx:491 | onChange | ColaboradoresPage | `{(e) => setSenha(e.target.value)}` |
| UI-0117 | apps/frontend/src/components/pages/colaboradores-page.tsx:497 | onClick | ColaboradoresPage | `{() => setShowSenha(!showSenha)}` |
| UI-0118 | apps/frontend/src/components/pages/colaboradores-page.tsx:509 | onChange | ColaboradoresPage | `{(e) => setPerfil(e.target.value)}` |
| UI-0119 | apps/frontend/src/components/pages/colaboradores-page.tsx:532 | onChange | ColaboradoresPage | `{(e) => setTelefone(e.target.value)}` |
| UI-0120 | apps/frontend/src/components/pages/colaboradores-page.tsx:543 | onChange | ColaboradoresPage | `{(e) => setCpfCnpj(e.target.value)}` |
| UI-0121 | apps/frontend/src/components/pages/colaboradores-page.tsx:553 | onChange | ColaboradoresPage | `{(e) => setTipoContrato(e.target.value)}` |
| UI-0122 | apps/frontend/src/components/pages/colaboradores-page.tsx:567 | onChange | ColaboradoresPage | `{(e) => setSalarioBase(e.target.value)}` |
| UI-0123 | apps/frontend/src/components/pages/colaboradores-page.tsx:578 | onChange | ColaboradoresPage | `{(e) => setCargaHoraria(e.target.value)}` |
| UI-0124 | apps/frontend/src/components/pages/colaboradores-page.tsx:589 | onChange | ColaboradoresPage | `{(e) => setChavePix(e.target.value)}` |
| UI-0125 | apps/frontend/src/components/pages/colaboradores-page.tsx:600 | onClick | ColaboradoresPage | `{() => setIsNewModalOpen(false)}` |
| UI-0126 | apps/frontend/src/components/pages/colaboradores-page.tsx:626 | onClick | ColaboradoresPage | `{() => setIsEditModalOpen(false)}` |
| UI-0127 | apps/frontend/src/components/pages/colaboradores-page.tsx:646 | onClick | ColaboradoresPage | `{() => setIsEditModalOpen(false)}` |
| UI-0128 | apps/frontend/src/components/pages/colaboradores-page.tsx:653 | onSubmit | ColaboradoresPage | `{handleEdit}` |
| UI-0129 | apps/frontend/src/components/pages/colaboradores-page.tsx:664 | onChange | ColaboradoresPage | `{(e) => setEditNome(e.target.value)}` |
| UI-0130 | apps/frontend/src/components/pages/colaboradores-page.tsx:673 | onChange | ColaboradoresPage | `{(e) => setEditPerfil(e.target.value)}` |
| UI-0131 | apps/frontend/src/components/pages/colaboradores-page.tsx:706 | onChange | ColaboradoresPage | `{(e) => setEditTelefone(e.target.value)}` |
| UI-0132 | apps/frontend/src/components/pages/colaboradores-page.tsx:717 | onChange | ColaboradoresPage | `{(e) => setEditCpfCnpj(e.target.value)}` |
| UI-0133 | apps/frontend/src/components/pages/colaboradores-page.tsx:727 | onChange | ColaboradoresPage | `{(e) => setEditTipoContrato(e.target.value)}` |
| UI-0134 | apps/frontend/src/components/pages/colaboradores-page.tsx:741 | onChange | ColaboradoresPage | `{(e) => setEditSalarioBase(e.target.value)}` |
| UI-0135 | apps/frontend/src/components/pages/colaboradores-page.tsx:751 | onChange | ColaboradoresPage | `{(e) => setEditCargaHoraria(e.target.value)}` |
| UI-0136 | apps/frontend/src/components/pages/colaboradores-page.tsx:761 | onChange | ColaboradoresPage | `{(e) => setEditChavePix(e.target.value)}` |
| UI-0137 | apps/frontend/src/components/pages/colaboradores-page.tsx:775 | onChange | ColaboradoresPage | `{(e) => setEditSenha(e.target.value)}` |
| UI-0138 | apps/frontend/src/components/pages/colaboradores-page.tsx:781 | onClick | ColaboradoresPage | `{() => setShowEditSenha(!showEditSenha)}` |
| UI-0139 | apps/frontend/src/components/pages/colaboradores-page.tsx:792 | onClick | ColaboradoresPage | `{() => setIsEditModalOpen(false)}` |
| UI-0140 | apps/frontend/src/components/pages/comunicacao-page.tsx:277 | onClick | ComunicacaoPage | `{() => setIsModalOpen(true)}` |
| UI-0141 | apps/frontend/src/components/pages/comunicacao-page.tsx:297 | onClick | ComunicacaoPage | `{() => setActiveMainTab(tab.id as any)}` |
| UI-0142 | apps/frontend/src/components/pages/comunicacao-page.tsx:360 | onClick | ComunicacaoPage | `{() => setActiveCanal(can)}` |
| UI-0143 | apps/frontend/src/components/pages/comunicacao-page.tsx:472 | onChange | ComunicacaoPage | `{(e) => handleUpdateLeadStatus(l.id, e.target.value)}` |
| UI-0144 | apps/frontend/src/components/pages/comunicacao-page.tsx:489 | onClick | ComunicacaoPage | `{() => startSimulator(l)}` |
| UI-0145 | apps/frontend/src/components/pages/comunicacao-page.tsx:496 | onClick | ComunicacaoPage | `{() => handleDeleteLead(l.id)}` |
| UI-0146 | apps/frontend/src/components/pages/comunicacao-page.tsx:524 | onClick | ComunicacaoPage | `{() => setSimulatingLead(null)}` |
| UI-0147 | apps/frontend/src/components/pages/comunicacao-page.tsx:547 | onSubmit | ComunicacaoPage | `{handleSimSendMessage}` |
| UI-0148 | apps/frontend/src/components/pages/comunicacao-page.tsx:552 | onChange | ComunicacaoPage | `{(e) => setSimText(e.target.value)}` |
| UI-0149 | apps/frontend/src/components/pages/comunicacao-page.tsx:590 | onClick | ComunicacaoPage | `{() => {                 setEditingStep(null);                 setStepOrdem(String(steps.length + 1));                 setStepPergunta("");                 setStepCampoChave("nomeCrianca");                 setIsStepModalOpen(true);               }}` |
| UI-0150 | apps/frontend/src/components/pages/comunicacao-page.tsx:631 | onClick | ComunicacaoPage | `{() => {                         setEditingStep(st);                         setStepOrdem(String(st.ordem));                         setStepPergunta(st.pergunta);                         setStepCampoChave(st.campoChave);                         setIs` |
| UI-0151 | apps/frontend/src/components/pages/comunicacao-page.tsx:643 | onClick | ComunicacaoPage | `{() => handleDeleteStep(st.id)}` |
| UI-0152 | apps/frontend/src/components/pages/comunicacao-page.tsx:660 | onClick | ComunicacaoPage | `{() => setIsModalOpen(false)}` |
| UI-0153 | apps/frontend/src/components/pages/comunicacao-page.tsx:675 | onClick | ComunicacaoPage | `{() => setIsModalOpen(false)}` |
| UI-0154 | apps/frontend/src/components/pages/comunicacao-page.tsx:682 | onSubmit | ComunicacaoPage | `{handleSendMessage}` |
| UI-0155 | apps/frontend/src/components/pages/comunicacao-page.tsx:688 | onChange | ComunicacaoPage | `{(e) => setCanal(e.target.value)}` |
| UI-0156 | apps/frontend/src/components/pages/comunicacao-page.tsx:703 | onChange | ComunicacaoPage | `{(e) => setDestino(e.target.value)}` |
| UI-0157 | apps/frontend/src/components/pages/comunicacao-page.tsx:715 | onChange | ComunicacaoPage | `{(e) => setTexto(e.target.value)}` |
| UI-0158 | apps/frontend/src/components/pages/comunicacao-page.tsx:724 | onClick | ComunicacaoPage | `{() => setIsModalOpen(false)}` |
| UI-0159 | apps/frontend/src/components/pages/comunicacao-page.tsx:747 | onClick | ComunicacaoPage | `{() => setIsStepModalOpen(false)}` |
| UI-0160 | apps/frontend/src/components/pages/comunicacao-page.tsx:764 | onClick | ComunicacaoPage | `{() => setIsStepModalOpen(false)}` |
| UI-0161 | apps/frontend/src/components/pages/comunicacao-page.tsx:771 | onSubmit | ComunicacaoPage | `{handleCreateOrUpdateStep}` |
| UI-0162 | apps/frontend/src/components/pages/comunicacao-page.tsx:780 | onChange | ComunicacaoPage | `{(e) => setStepOrdem(e.target.value)}` |
| UI-0163 | apps/frontend/src/components/pages/comunicacao-page.tsx:789 | onChange | ComunicacaoPage | `{(e) => setStepCampoChave(e.target.value)}` |
| UI-0164 | apps/frontend/src/components/pages/comunicacao-page.tsx:806 | onChange | ComunicacaoPage | `{(e) => setStepPergunta(e.target.value)}` |
| UI-0165 | apps/frontend/src/components/pages/comunicacao-page.tsx:815 | onClick | ComunicacaoPage | `{() => setIsStepModalOpen(false)}` |
| UI-0166 | apps/frontend/src/components/pages/contratos-page.tsx:253 | onClick | ContratosPage | `{openCreateTemplate}` |
| UI-0167 | apps/frontend/src/components/pages/contratos-page.tsx:283 | onChange | ContratosPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0168 | apps/frontend/src/components/pages/contratos-page.tsx:322 | onClick | ContratosPage | `{() => openEditTemplate(temp)}` |
| UI-0169 | apps/frontend/src/components/pages/contratos-page.tsx:329 | onClick | ContratosPage | `{() => handleDeleteTemplate(temp.id)}` |
| UI-0170 | apps/frontend/src/components/pages/contratos-page.tsx:357 | onClick | ContratosPage | `{() => handlePrintBlank(temp)}` |
| UI-0171 | apps/frontend/src/components/pages/contratos-page.tsx:366 | onClick | ContratosPage | `{() => {                       setSelectedTemplate(temp);                       setIsSendModalOpen(true);                     }}` |
| UI-0172 | apps/frontend/src/components/pages/contratos-page.tsx:385 | onClick | ContratosPage | `{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}` |
| UI-0173 | apps/frontend/src/components/pages/contratos-page.tsx:401 | onClick | ContratosPage | `{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}` |
| UI-0174 | apps/frontend/src/components/pages/contratos-page.tsx:409 | onSubmit | ContratosPage | `{handleSendToPaciente}` |
| UI-0175 | apps/frontend/src/components/pages/contratos-page.tsx:418 | onChange | ContratosPage | `{(e) => setSelectedPacienteId(e.target.value)}` |
| UI-0176 | apps/frontend/src/components/pages/contratos-page.tsx:440 | onChange | ContratosPage | `{(e) => setCValor(e.target.value)}` |
| UI-0177 | apps/frontend/src/components/pages/contratos-page.tsx:449 | onChange | ContratosPage | `{(e) => setCParcelas(e.target.value)}` |
| UI-0178 | apps/frontend/src/components/pages/contratos-page.tsx:462 | onChange | ContratosPage | `{(e) => setCDiaVenc(e.target.value)}` |
| UI-0179 | apps/frontend/src/components/pages/contratos-page.tsx:472 | onClick | ContratosPage | `{() => { setIsSendModalOpen(false); setSelectedTemplate(null); }}` |
| UI-0180 | apps/frontend/src/components/pages/contratos-page.tsx:495 | onClick | ContratosPage | `{() => setIsTemplateModalOpen(false)}` |
| UI-0181 | apps/frontend/src/components/pages/contratos-page.tsx:512 | onClick | ContratosPage | `{() => setIsTemplateModalOpen(false)}` |
| UI-0182 | apps/frontend/src/components/pages/contratos-page.tsx:519 | onSubmit | ContratosPage | `{handleSaveTemplate}` |
| UI-0183 | apps/frontend/src/components/pages/contratos-page.tsx:528 | onChange | ContratosPage | `{(e) => setTTitulo(e.target.value)}` |
| UI-0184 | apps/frontend/src/components/pages/contratos-page.tsx:536 | onChange | ContratosPage | `{(e) => setTTipo(e.target.value)}` |
| UI-0185 | apps/frontend/src/components/pages/contratos-page.tsx:554 | onChange | ContratosPage | `{(e) => setTDescricao(e.target.value)}` |
| UI-0186 | apps/frontend/src/components/pages/contratos-page.tsx:566 | onChange | ContratosPage | `{(e) => setTConteudo(e.target.value)}` |
| UI-0187 | apps/frontend/src/components/pages/contratos-page.tsx:577 | onChange | ContratosPage | `{(e) => setVincularPdfModelo(e.target.checked)}` |
| UI-0188 | apps/frontend/src/components/pages/contratos-page.tsx:591 | onChange | ContratosPage | `{(e) => setTUploadFile(e.target.files?.[0] \|\| null)}` |
| UI-0189 | apps/frontend/src/components/pages/contratos-page.tsx:606 | onClick | ContratosPage | `{() => setIsTemplateModalOpen(false)}` |
| UI-0190 | apps/frontend/src/components/pages/dashboard-page.tsx:372 | onClick | DashboardPage | `{() => router.push("/agenda")}` |
| UI-0191 | apps/frontend/src/components/pages/escolar-page.tsx:216 | onClick | EscolarPage | `{() => setIsModalOpen(true)}` |
| UI-0192 | apps/frontend/src/components/pages/escolar-page.tsx:235 | onChange | EscolarPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0193 | apps/frontend/src/components/pages/escolar-page.tsx:272 | onClick | EscolarPage | `{() => handleDeleteContato(esc.id)}` |
| UI-0194 | apps/frontend/src/components/pages/escolar-page.tsx:308 | onClick | EscolarPage | `{() => setSelectedEscola(esc)}` |
| UI-0195 | apps/frontend/src/components/pages/escolar-page.tsx:330 | onClick | EscolarPage | `{() => setSelectedEscola(null)}` |
| UI-0196 | apps/frontend/src/components/pages/escolar-page.tsx:351 | onClick | EscolarPage | `{() => setSelectedEscola(null)}` |
| UI-0197 | apps/frontend/src/components/pages/escolar-page.tsx:365 | onClick | EscolarPage | `{() => setIsNewReuniaoModalOpen(true)}` |
| UI-0198 | apps/frontend/src/components/pages/escolar-page.tsx:382 | onClick | EscolarPage | `{() => handleDeleteReuniao(re.id)}` |
| UI-0199 | apps/frontend/src/components/pages/escolar-page.tsx:413 | onClick | EscolarPage | `{() => setIsNewReuniaoModalOpen(false)}` |
| UI-0200 | apps/frontend/src/components/pages/escolar-page.tsx:428 | onClick | EscolarPage | `{() => setIsNewReuniaoModalOpen(false)}` |
| UI-0201 | apps/frontend/src/components/pages/escolar-page.tsx:435 | onSubmit | EscolarPage | `{handleCreateReuniao}` |
| UI-0202 | apps/frontend/src/components/pages/escolar-page.tsx:442 | onChange | EscolarPage | `{(e) => setReuniaoData(e.target.value)}` |
| UI-0203 | apps/frontend/src/components/pages/escolar-page.tsx:454 | onChange | EscolarPage | `{(e) => setReuniaoObjetivo(e.target.value)}` |
| UI-0204 | apps/frontend/src/components/pages/escolar-page.tsx:465 | onChange | EscolarPage | `{(e) => setReuniaoResumo(e.target.value)}` |
| UI-0205 | apps/frontend/src/components/pages/escolar-page.tsx:473 | onClick | EscolarPage | `{() => setIsNewReuniaoModalOpen(false)}` |
| UI-0206 | apps/frontend/src/components/pages/escolar-page.tsx:496 | onClick | EscolarPage | `{() => setIsModalOpen(false)}` |
| UI-0207 | apps/frontend/src/components/pages/escolar-page.tsx:514 | onClick | EscolarPage | `{() => setIsModalOpen(false)}` |
| UI-0208 | apps/frontend/src/components/pages/escolar-page.tsx:522 | onSubmit | EscolarPage | `{handleCreateContato}` |
| UI-0209 | apps/frontend/src/components/pages/escolar-page.tsx:528 | onChange | EscolarPage | `{(e) => setPacienteId(e.target.value)}` |
| UI-0210 | apps/frontend/src/components/pages/escolar-page.tsx:546 | onChange | EscolarPage | `{(e) => setEscolaNome(e.target.value)}` |
| UI-0211 | apps/frontend/src/components/pages/escolar-page.tsx:558 | onChange | EscolarPage | `{(e) => setProfessor(e.target.value)}` |
| UI-0212 | apps/frontend/src/components/pages/escolar-page.tsx:569 | onChange | EscolarPage | `{(e) => setCoordenador(e.target.value)}` |
| UI-0213 | apps/frontend/src/components/pages/escolar-page.tsx:582 | onChange | EscolarPage | `{(e) => setTelefone(e.target.value)}` |
| UI-0214 | apps/frontend/src/components/pages/escolar-page.tsx:593 | onChange | EscolarPage | `{(e) => setEmail(e.target.value)}` |
| UI-0215 | apps/frontend/src/components/pages/escolar-page.tsx:605 | onChange | EscolarPage | `{(e) => setObservacoes(e.target.value)}` |
| UI-0216 | apps/frontend/src/components/pages/escolar-page.tsx:613 | onClick | EscolarPage | `{() => setIsModalOpen(false)}` |
| UI-0217 | apps/frontend/src/components/pages/financeiro-page.tsx:658 | onClick | FinanceiroPage | `{() => setIsModalOpen(true)}` |
| UI-0218 | apps/frontend/src/components/pages/financeiro-page.tsx:682 | onClick | FinanceiroPage | `{() => setActiveTab(tab.id as any)}` |
| UI-0219 | apps/frontend/src/components/pages/financeiro-page.tsx:857 | onChange | FinanceiroPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0220 | apps/frontend/src/components/pages/financeiro-page.tsx:869 | onClick | FinanceiroPage | `{() => setTipoFilter(t)}` |
| UI-0221 | apps/frontend/src/components/pages/financeiro-page.tsx:885 | onChange | FinanceiroPage | `{(e) => setContaFilter(e.target.value)}` |
| UI-0222 | apps/frontend/src/components/pages/financeiro-page.tsx:972 | onClick | FinanceiroPage | `{() => openPixCheckout(l)}` |
| UI-0223 | apps/frontend/src/components/pages/financeiro-page.tsx:980 | onClick | FinanceiroPage | `{() => handlePagar(l.id)}` |
| UI-0224 | apps/frontend/src/components/pages/financeiro-page.tsx:991 | onClick | FinanceiroPage | `{() => handlePrintContracheque(l)}` |
| UI-0225 | apps/frontend/src/components/pages/financeiro-page.tsx:1000 | onClick | FinanceiroPage | `{() => handlePrintComprovante(l)}` |
| UI-0226 | apps/frontend/src/components/pages/financeiro-page.tsx:1039 | onChange | FinanceiroPage | `{(e) => setMesReferencia(e.target.value)}` |
| UI-0227 | apps/frontend/src/components/pages/financeiro-page.tsx:1074 | onClick | FinanceiroPage | `{() => openAdvancesModal(emp)}` |
| UI-0228 | apps/frontend/src/components/pages/financeiro-page.tsx:1082 | onClick | FinanceiroPage | `{async () => {                             setSelectedEmp(emp);                             // Load employee advances for the payroll calculation                             const res = await api.get(`/financeiro/adiantamentos?refMes=${mesReferencia}` |
| UI-0229 | apps/frontend/src/components/pages/financeiro-page.tsx:1123 | onChange | FinanceiroPage | `{(e) => setMesReferencia(e.target.value)}` |
| UI-0230 | apps/frontend/src/components/pages/financeiro-page.tsx:1163 | onClick | FinanceiroPage | `{() => handleLancarRepasse(rep)}` |
| UI-0231 | apps/frontend/src/components/pages/financeiro-page.tsx:1221 | onClick | FinanceiroPage | `{() => {                                 const text = `Olá! Gostaríamos de lembrar que a cobrança de "${l.descricao}" no valor de ${formatCurrency(l.valor)} venceu em ${formatDate(l.vencimento)} e consta pendente no Instituto Conectar. Confira os dad` |
| UI-0232 | apps/frontend/src/components/pages/financeiro-page.tsx:1347 | onChange | FinanceiroPage | `{(e) => setAberturaSaldo(e.target.value)}` |
| UI-0233 | apps/frontend/src/components/pages/financeiro-page.tsx:1353 | onClick | FinanceiroPage | `{handleAbrirCaixa}` |
| UI-0234 | apps/frontend/src/components/pages/financeiro-page.tsx:1395 | onChange | FinanceiroPage | `{(e) => setFechamentoFisico(e.target.value)}` |
| UI-0235 | apps/frontend/src/components/pages/financeiro-page.tsx:1417 | onChange | FinanceiroPage | `{(e) => setFechamentoJustificativa(e.target.value)}` |
| UI-0236 | apps/frontend/src/components/pages/financeiro-page.tsx:1423 | onClick | FinanceiroPage | `{handleFecharCaixa}` |
| UI-0237 | apps/frontend/src/components/pages/financeiro-page.tsx:1468 | onClick | FinanceiroPage | `{() => handleAprovarCaixa(c.id)}` |
| UI-0238 | apps/frontend/src/components/pages/financeiro-page.tsx:1501 | onClick | FinanceiroPage | `{() => setIsModalOpen(false)}` |
| UI-0239 | apps/frontend/src/components/pages/financeiro-page.tsx:1515 | onClick | FinanceiroPage | `{() => setIsModalOpen(false)}` |
| UI-0240 | apps/frontend/src/components/pages/financeiro-page.tsx:1520 | onSubmit | FinanceiroPage | `{handleCreateLancamento}` |
| UI-0241 | apps/frontend/src/components/pages/financeiro-page.tsx:1526 | onChange | FinanceiroPage | `{(e) => {                         setTipo(e.target.value);                         setCategoria(e.target.value === "RECEITA" ? "Mensalidades Pacientes" : "Salários (CLT)");                       }}` |
| UI-0242 | apps/frontend/src/components/pages/financeiro-page.tsx:1541 | onChange | FinanceiroPage | `{(e) => setCategoria(e.target.value)}` |
| UI-0243 | apps/frontend/src/components/pages/financeiro-page.tsx:1574 | onChange | FinanceiroPage | `{(e) => setDescricao(e.target.value)}` |
| UI-0244 | apps/frontend/src/components/pages/financeiro-page.tsx:1588 | onChange | FinanceiroPage | `{(e) => setValor(e.target.value)}` |
| UI-0245 | apps/frontend/src/components/pages/financeiro-page.tsx:1597 | onChange | FinanceiroPage | `{(e) => setForma(e.target.value)}` |
| UI-0246 | apps/frontend/src/components/pages/financeiro-page.tsx:1617 | onChange | FinanceiroPage | `{(e) => setVencimento(e.target.value)}` |
| UI-0247 | apps/frontend/src/components/pages/financeiro-page.tsx:1626 | onChange | FinanceiroPage | `{(e) => setContaCaixa(e.target.value)}` |
| UI-0248 | apps/frontend/src/components/pages/financeiro-page.tsx:1644 | onChange | FinanceiroPage | `{(e) => setRepetirDespesa(e.target.checked)}` |
| UI-0249 | apps/frontend/src/components/pages/financeiro-page.tsx:1655 | onChange | FinanceiroPage | `{(e) => setRepetirMeses(e.target.value)}` |
| UI-0250 | apps/frontend/src/components/pages/financeiro-page.tsx:1667 | onClick | FinanceiroPage | `{() => setIsModalOpen(false)}` |
| UI-0251 | apps/frontend/src/components/pages/financeiro-page.tsx:1689 | onClick | FinanceiroPage | `{() => { setIsPayrollModalOpen(false); setSelectedEmp(null); }}` |
| UI-0252 | apps/frontend/src/components/pages/financeiro-page.tsx:1712 | onChange | FinanceiroPage | `{(e) => setHorasExtras(e.target.value)}` |
| UI-0253 | apps/frontend/src/components/pages/financeiro-page.tsx:1721 | onChange | FinanceiroPage | `{(e) => setDescontosExtras(e.target.value)}` |
| UI-0254 | apps/frontend/src/components/pages/financeiro-page.tsx:1734 | onChange | FinanceiroPage | `{(e) => setIncluirVT(e.target.checked)}` |
| UI-0255 | apps/frontend/src/components/pages/financeiro-page.tsx:1747 | onChange | FinanceiroPage | `{(e) => setIncluirFerias(e.target.checked)}` |
| UI-0256 | apps/frontend/src/components/pages/financeiro-page.tsx:1836 | onClick | FinanceiroPage | `{() => { setIsPayrollModalOpen(false); setSelectedEmp(null); }}` |
| UI-0257 | apps/frontend/src/components/pages/financeiro-page.tsx:1842 | onClick | FinanceiroPage | `{() => handleLaunchPayroll(payrollCalc.liquido, payrollCalc.proventos, payrollCalc.descontos, payrollCalc.advancesVal)}` |
| UI-0258 | apps/frontend/src/components/pages/financeiro-page.tsx:1859 | onClick | FinanceiroPage | `{() => { setIsAdvancesModalOpen(false); setSelectedEmp(null); }}` |
| UI-0259 | apps/frontend/src/components/pages/financeiro-page.tsx:1873 | onClick | FinanceiroPage | `{() => { setIsAdvancesModalOpen(false); setSelectedEmp(null); }}` |
| UI-0260 | apps/frontend/src/components/pages/financeiro-page.tsx:1888 | onChange | FinanceiroPage | `{(e) => setAdvVal(e.target.value)}` |
| UI-0261 | apps/frontend/src/components/pages/financeiro-page.tsx:1898 | onChange | FinanceiroPage | `{(e) => setAdvObs(e.target.value)}` |
| UI-0262 | apps/frontend/src/components/pages/financeiro-page.tsx:1905 | onClick | FinanceiroPage | `{handleAddAdvance}` |
| UI-0263 | apps/frontend/src/components/pages/financeiro-page.tsx:1922 | onClick | FinanceiroPage | `{() => handleDeleteAdvance(adv.id)}` |
| UI-0264 | apps/frontend/src/components/pages/financeiro-page.tsx:1944 | onClick | FinanceiroPage | `{() => setIsPixModalOpen(false)}` |
| UI-0265 | apps/frontend/src/components/pages/financeiro-page.tsx:1958 | onClick | FinanceiroPage | `{() => setIsPixModalOpen(false)}` |
| UI-0266 | apps/frontend/src/components/pages/financeiro-page.tsx:1968 | onClick | FinanceiroPage | `{() => {                     handlePagar(pixPayload.id);                     setIsPixModalOpen(false);                   }}` |
| UI-0267 | apps/frontend/src/components/pages/ia-page.tsx:132 | onClick | IaPage | `{() => {                   setSelectedFeature(feat);                   setResponse("");                   setPrompt("");                 }}` |
| UI-0268 | apps/frontend/src/components/pages/ia-page.tsx:179 | onChange | IaPage | `{(e) => setPacienteId(e.target.value)}` |
| UI-0269 | apps/frontend/src/components/pages/ia-page.tsx:191 | onSubmit | IaPage | `{handleGenerate}` |
| UI-0270 | apps/frontend/src/components/pages/ia-page.tsx:196 | onChange | IaPage | `{(e) => setPrompt(e.target.value)}` |
| UI-0271 | apps/frontend/src/components/pages/ia-page.tsx:234 | onClick | IaPage | `{() => setResponse("")}` |
| UI-0272 | apps/frontend/src/components/pages/lista-espera-page.tsx:57 | onClick | ListaEsperaPage | `{loadList}` |
| UI-0273 | apps/frontend/src/components/pages/lista-espera-page.tsx:72 | onClick | ListaEsperaPage | `{() => setIsModalOpen(true)}` |
| UI-0274 | apps/frontend/src/components/pages/lista-espera-page.tsx:91 | onChange | ListaEsperaPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0275 | apps/frontend/src/components/pages/lista-espera-page.tsx:140 | onClick | ListaEsperaPage | `{() => handleRemove(wait.id)}` |
| UI-0276 | apps/frontend/src/components/pages/lista-espera-page.tsx:162 | onClick | ListaEsperaPage | `{() => setIsModalOpen(false)}` |
| UI-0277 | apps/frontend/src/components/pages/lista-espera-page.tsx:178 | onClick | ListaEsperaPage | `{() => setIsModalOpen(false)}` |
| UI-0278 | apps/frontend/src/components/pages/lista-espera-page.tsx:186 | onSubmit | ListaEsperaPage | `{handleCreateWait}` |
| UI-0279 | apps/frontend/src/components/pages/lista-espera-page.tsx:194 | onChange | ListaEsperaPage | `{(e) => setNome(e.target.value)}` |
| UI-0280 | apps/frontend/src/components/pages/lista-espera-page.tsx:207 | onChange | ListaEsperaPage | `{(e) => setTelefone(e.target.value)}` |
| UI-0281 | apps/frontend/src/components/pages/lista-espera-page.tsx:216 | onChange | ListaEsperaPage | `{(e) => setEspecialidade(e.target.value)}` |
| UI-0282 | apps/frontend/src/components/pages/lista-espera-page.tsx:232 | onChange | ListaEsperaPage | `{(e) => setObs(e.target.value)}` |
| UI-0283 | apps/frontend/src/components/pages/lista-espera-page.tsx:241 | onClick | ListaEsperaPage | `{() => setIsModalOpen(false)}` |
| UI-0284 | apps/frontend/src/components/pages/login-page.tsx:201 | onSubmit | LoginPage | `{handleSubmit(onSubmit)}` |
| UI-0285 | apps/frontend/src/components/pages/login-page.tsx:255 | onClick | LoginPage | `{() => setShowPassword(!showPassword)}` |
| UI-0286 | apps/frontend/src/components/pages/login-page.tsx:314 | onClick | LoginPage | `{() => router.push("/portal/login")}` |
| UI-0287 | apps/frontend/src/components/pages/login-page.tsx:322 | onClick | LoginPage | `{() => {                 toast.info("Você já está na página de login do profissional.");               }}` |
| UI-0288 | apps/frontend/src/components/pages/pacientes/paciente-card.tsx:98 | onClick | PacienteCard | `{() => onViewDetails(paciente)}` |
| UI-0289 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:183 | onClick | PacienteCreateModal | `{onClose}` |
| UI-0290 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:204 | onClick | PacienteCreateModal | `{onClose}` |
| UI-0291 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:223 | onClick | PacienteCreateModal | `{() => setActiveTab(tab.id)}` |
| UI-0292 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:240 | onSubmit | PacienteCreateModal | `{handleSubmit}` |
| UI-0293 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:260 | onChange | PacienteCreateModal | `{(e) => setNome(e.target.value)}` |
| UI-0294 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:273 | onChange | PacienteCreateModal | `{(e) => setDataNascimento(e.target.value)}` |
| UI-0295 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:284 | onChange | PacienteCreateModal | `{(e) => setSexo(e.target.value)}` |
| UI-0296 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:301 | onChange | PacienteCreateModal | `{(e) => setCpf(e.target.value)}` |
| UI-0297 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:312 | onChange | PacienteCreateModal | `{(e) => setStatus(e.target.value)}` |
| UI-0298 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:335 | onChange | PacienteCreateModal | `{(e) => setModeloCobranca(e.target.value)}` |
| UI-0299 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:356 | onChange | PacienteCreateModal | `{(e) => setValorConsulta(e.target.value)}` |
| UI-0300 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:376 | onChange | PacienteCreateModal | `{(e) => setCep(e.target.value)}` |
| UI-0301 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:377 | onBlur | PacienteCreateModal | `{handleCepBlur}` |
| UI-0302 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:390 | onChange | PacienteCreateModal | `{(e) => setLogradouro(e.target.value)}` |
| UI-0303 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:403 | onChange | PacienteCreateModal | `{(e) => setNumero(e.target.value)}` |
| UI-0304 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:416 | onChange | PacienteCreateModal | `{(e) => setComplemento(e.target.value)}` |
| UI-0305 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:429 | onChange | PacienteCreateModal | `{(e) => setBairro(e.target.value)}` |
| UI-0306 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:442 | onChange | PacienteCreateModal | `{(e) => setCidade(e.target.value)}` |
| UI-0307 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:456 | onChange | PacienteCreateModal | `{(e) =>                             setEstado(e.target.value.toUpperCase())                           }` |
| UI-0308 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:483 | onChange | PacienteCreateModal | `{(e) => setResponsavelNome(e.target.value)}` |
| UI-0309 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:494 | onChange | PacienteCreateModal | `{(e) =>                           setResponsavelParentesco(e.target.value)                         }` |
| UI-0310 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:518 | onChange | PacienteCreateModal | `{(e) =>                           setResponsavelProfissao(e.target.value)                         }` |
| UI-0311 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:534 | onChange | PacienteCreateModal | `{(e) => setResponsavelTel(e.target.value)}` |
| UI-0312 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:547 | onChange | PacienteCreateModal | `{(e) => setResponsavelEmail(e.target.value)}` |
| UI-0313 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:570 | onChange | PacienteCreateModal | `{(e) => setEscola(e.target.value)}` |
| UI-0314 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:583 | onChange | PacienteCreateModal | `{(e) => setSerie(e.target.value)}` |
| UI-0315 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:594 | onChange | PacienteCreateModal | `{(e) => setTurnoEscolar(e.target.value)}` |
| UI-0316 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:612 | onChange | PacienteCreateModal | `{(e) => setNomeProf(e.target.value)}` |
| UI-0317 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:625 | onChange | PacienteCreateModal | `{(e) => setCoordenador(e.target.value)}` |
| UI-0318 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:648 | onChange | PacienteCreateModal | `{(e) => setDiagnosticoDesc(e.target.value)}` |
| UI-0319 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:661 | onChange | PacienteCreateModal | `{(e) => setDiagnosticoCid(e.target.value)}` |
| UI-0320 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:674 | onChange | PacienteCreateModal | `{(e) => setMedicamentos(e.target.value)}` |
| UI-0321 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:687 | onChange | PacienteCreateModal | `{(e) => setAlergias(e.target.value)}` |
| UI-0322 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:700 | onChange | PacienteCreateModal | `{(e) =>                           setSensibilidadeSensorial(e.target.value)                         }` |
| UI-0323 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:715 | onChange | PacienteCreateModal | `{(e) => setHiperfoco(e.target.value)}` |
| UI-0324 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:728 | onChange | PacienteCreateModal | `{(e) => setObservacoes(e.target.value)}` |
| UI-0325 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:743 | onClick | PacienteCreateModal | `{() => {                         if (activeTab === "contato") setActiveTab("dados");                         else if (activeTab === "escola")                           setActiveTab("contato");                         else if (activeTab === "clinico")` |
| UI-0326 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:758 | onClick | PacienteCreateModal | `{() => {                         if (activeTab === "dados") setActiveTab("contato");                         else if (activeTab === "contato")                           setActiveTab("escola");                         else if (activeTab === "escola") ` |
| UI-0327 | apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:775 | onClick | PacienteCreateModal | `{onClose}` |
| UI-0328 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:151 | onClick | PacienteDetailsDrawer | `{onClose}` |
| UI-0329 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:178 | onClick | PacienteDetailsDrawer | `{() => {                     router.push(`/prontuarios?pacienteId=${selectedPaciente.id}`);                     onClose();                   }}` |
| UI-0330 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:188 | onClick | PacienteDetailsDrawer | `{onClose}` |
| UI-0331 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:208 | onClick | PacienteDetailsDrawer | `{() => setActiveProfileTab(tab.id)}` |
| UI-0332 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:546 | onClick | PacienteDetailsDrawer | `{() => setIsNewContratoOpen(true)}` |
| UI-0333 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:614 | onClick | PacienteDetailsDrawer | `{() => handleDeleteContrato(cont.id)}` |
| UI-0334 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:623 | onClick | PacienteDetailsDrawer | `{() => handleSignContrato(cont.id)}` |
| UI-0335 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:639 | onClick | PacienteDetailsDrawer | `{() => setIsNewContratoOpen(false)}` |
| UI-0336 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:653 | onClick | PacienteDetailsDrawer | `{() => setIsNewContratoOpen(false)}` |
| UI-0337 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:658 | onSubmit | PacienteDetailsDrawer | `{handleCreateContrato}` |
| UI-0338 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:665 | onChange | PacienteDetailsDrawer | `{(e) => setCTitulo(e.target.value)}` |
| UI-0339 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:674 | onChange | PacienteDetailsDrawer | `{(e) => setCTipo(e.target.value)}` |
| UI-0340 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:693 | onChange | PacienteDetailsDrawer | `{(e) => setCValor(e.target.value)}` |
| UI-0341 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:702 | onChange | PacienteDetailsDrawer | `{(e) => setCParcelas(e.target.value)}` |
| UI-0342 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:715 | onChange | PacienteDetailsDrawer | `{(e) => setCDiaVenc(e.target.value)}` |
| UI-0343 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:728 | onChange | PacienteDetailsDrawer | `{(e) => setVincularPDF(e.target.checked)}` |
| UI-0344 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:742 | onChange | PacienteDetailsDrawer | `{(e) => setCUploadFile(e.target.files?.[0] \|\| null)}` |
| UI-0345 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:752 | onClick | PacienteDetailsDrawer | `{() => setIsNewContratoOpen(false)}` |
| UI-0346 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:774 | onClose | PacienteDetailsDrawer | `{() => {                           setIsSignatureModalOpen(false);                           setSigningContratoId(null);                         }}` |
| UI-0347 | apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:778 | onSave | PacienteDetailsDrawer | `{submitSignature}` |
| UI-0348 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:82 | onClick | SignaturePadModal | `{onClose}` |
| UI-0349 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:89 | onClick | SignaturePadModal | `{onClose}` |
| UI-0350 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:100 | onMouseDown | SignaturePadModal | `{startDrawing}` |
| UI-0351 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:101 | onMouseMove | SignaturePadModal | `{draw}` |
| UI-0352 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:102 | onMouseUp | SignaturePadModal | `{stopDrawing}` |
| UI-0353 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:103 | onMouseLeave | SignaturePadModal | `{stopDrawing}` |
| UI-0354 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:104 | onTouchStart | SignaturePadModal | `{startDrawing}` |
| UI-0355 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:105 | onTouchMove | SignaturePadModal | `{draw}` |
| UI-0356 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:106 | onTouchEnd | SignaturePadModal | `{stopDrawing}` |
| UI-0357 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:113 | onClick | SignaturePadModal | `{clearCanvas}` |
| UI-0358 | apps/frontend/src/components/pages/pacientes/signature-pad-modal.tsx:121 | onClick | SignaturePadModal | `{saveSignature}` |
| UI-0359 | apps/frontend/src/components/pages/pacientes-page.tsx:116 | onClick | PacientesPage | `{() => setIsNewModalOpen(true)}` |
| UI-0360 | apps/frontend/src/components/pages/pacientes-page.tsx:138 | onChange | PacientesPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0361 | apps/frontend/src/components/pages/pacientes-page.tsx:152 | onClick | PacientesPage | `{() => setStatusFilter(status)}` |
| UI-0362 | apps/frontend/src/components/pages/pacientes-page.tsx:180 | onViewDetails | PacientesPage | `{(p) => setSelectedPaciente(p)}` |
| UI-0363 | apps/frontend/src/components/pages/pacientes-page.tsx:202 | onClose | PacientesPage | `{() => setSelectedPaciente(null)}` |
| UI-0364 | apps/frontend/src/components/pages/pacientes-page.tsx:208 | onClose | PacientesPage | `{() => setIsNewModalOpen(false)}` |
| UI-0365 | apps/frontend/src/components/pages/pacientes-page.tsx:209 | onSubmit | PacientesPage | `{handleCreatePaciente}` |
| UI-0366 | apps/frontend/src/components/pages/perfil-page.tsx:212 | onClick | PerfilPage | `{() => setActiveTab("dados")}` |
| UI-0367 | apps/frontend/src/components/pages/perfil-page.tsx:225 | onClick | PerfilPage | `{() => setActiveTab("senha")}` |
| UI-0368 | apps/frontend/src/components/pages/perfil-page.tsx:238 | onClick | PerfilPage | `{() => setActiveTab("holerites")}` |
| UI-0369 | apps/frontend/src/components/pages/perfil-page.tsx:259 | onSubmit | PerfilPage | `{handleUpdateProfile}` |
| UI-0370 | apps/frontend/src/components/pages/perfil-page.tsx:271 | onChange | PerfilPage | `{(e) => setNome(e.target.value)}` |
| UI-0371 | apps/frontend/src/components/pages/perfil-page.tsx:296 | onChange | PerfilPage | `{(e) => setFoto(e.target.value)}` |
| UI-0372 | apps/frontend/src/components/pages/perfil-page.tsx:316 | onSubmit | PerfilPage | `{handleChangePassword}` |
| UI-0373 | apps/frontend/src/components/pages/perfil-page.tsx:330 | onChange | PerfilPage | `{(e) => setNovaSenha(e.target.value)}` |
| UI-0374 | apps/frontend/src/components/pages/perfil-page.tsx:336 | onClick | PerfilPage | `{() => setShowNovaSenha(!showNovaSenha)}` |
| UI-0375 | apps/frontend/src/components/pages/perfil-page.tsx:350 | onChange | PerfilPage | `{(e) => setConfirmarSenha(e.target.value)}` |
| UI-0376 | apps/frontend/src/components/pages/perfil-page.tsx:356 | onClick | PerfilPage | `{() => setShowConfirmarSenha(!showConfirmarSenha)}` |
| UI-0377 | apps/frontend/src/components/pages/perfil-page.tsx:420 | onClick | PerfilPage | `{() => handlePrintContracheque(l)}` |
| UI-0378 | apps/frontend/src/components/pages/plano-terapeutico/plano-card.tsx:56 | onClick | PlanoCard | `{() => onUpdateProgresso(meta.id, meta.progresso)}` |
| UI-0379 | apps/frontend/src/components/pages/plano-terapeutico/plano-card.tsx:65 | onClick | PlanoCard | `{() => onSelectMeta(meta)}` |
| UI-0380 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:33 | onClick | PlanoMetaModal | `{onClose}` |
| UI-0381 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:49 | onClick | PlanoMetaModal | `{onClose}` |
| UI-0382 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:57 | onSubmit | PlanoMetaModal | `{handleSubmit}` |
| UI-0383 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:65 | onChange | PlanoMetaModal | `{(e) => setObjetivo(e.target.value)}` |
| UI-0384 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:75 | onChange | PlanoMetaModal | `{(e) => setDescricao(e.target.value)}` |
| UI-0385 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:87 | onChange | PlanoMetaModal | `{(e) => setPrazo(e.target.value)}` |
| UI-0386 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:95 | onClick | PlanoMetaModal | `{onClose}` |
| UI-0387 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:147 | onClick | PlanoProgressoModal | `{onClose}` |
| UI-0388 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:160 | onClick | PlanoProgressoModal | `{onClose}` |
| UI-0389 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:168 | onSubmit | PlanoProgressoModal | `{handleSubmit}` |
| UI-0390 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:179 | onChange | PlanoProgressoModal | `{(e) => setProgressoVal(parseInt(e.target.value))}` |
| UI-0391 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:190 | onChange | PlanoProgressoModal | `{(e) => setProgressoNota(e.target.value)}` |
| UI-0392 | apps/frontend/src/components/pages/plano-terapeutico/plano-modal.tsx:199 | onClick | PlanoProgressoModal | `{onClose}` |
| UI-0393 | apps/frontend/src/components/pages/ponto-page.tsx:466 | onClick | PontoPage | `{handleBaterPonto}` |
| UI-0394 | apps/frontend/src/components/pages/ponto-page.tsx:491 | onClick | PontoPage | `{() => setActiveTab("meu")}` |
| UI-0395 | apps/frontend/src/components/pages/ponto-page.tsx:506 | onClick | PontoPage | `{() => setActiveTab("admin-todos")}` |
| UI-0396 | apps/frontend/src/components/pages/ponto-page.tsx:519 | onClick | PontoPage | `{() => setActiveTab("admin-solicitacoes")}` |
| UI-0397 | apps/frontend/src/components/pages/ponto-page.tsx:535 | onClick | PontoPage | `{() => setActiveTab("admin-horarios")}` |
| UI-0398 | apps/frontend/src/components/pages/ponto-page.tsx:548 | onClick | PontoPage | `{() => setActiveTab("admin-transporte")}` |
| UI-0399 | apps/frontend/src/components/pages/ponto-page.tsx:601 | onClick | PontoPage | `{() => setIsAjusteModalOpen(true)}` |
| UI-0400 | apps/frontend/src/components/pages/ponto-page.tsx:637 | onClick | PontoPage | `{() => {                                   setLightboxUrl(r.fotoAuditoria!);                                   setIsLightboxOpen(true);                                 }}` |
| UI-0401 | apps/frontend/src/components/pages/ponto-page.tsx:702 | onChange | PontoPage | `{(e) => setHistoryStart(e.target.value)}` |
| UI-0402 | apps/frontend/src/components/pages/ponto-page.tsx:712 | onChange | PontoPage | `{(e) => setHistoryEnd(e.target.value)}` |
| UI-0403 | apps/frontend/src/components/pages/ponto-page.tsx:724 | onChange | PontoPage | `{(e) => setHistorySearch(e.target.value)}` |
| UI-0404 | apps/frontend/src/components/pages/ponto-page.tsx:761 | onClick | PontoPage | `{() => {                                 setLightboxUrl(r.fotoAuditoria!);                                 setIsLightboxOpen(true);                               }}` |
| UI-0405 | apps/frontend/src/components/pages/ponto-page.tsx:862 | onClick | PontoPage | `{() => {                                 setLightboxUrl(r.fotoAuditoria!);                                 setIsLightboxOpen(true);                               }}` |
| UI-0406 | apps/frontend/src/components/pages/ponto-page.tsx:888 | onClick | PontoPage | `{() => handleAvaliarSolicitacao(r.id, false)}` |
| UI-0407 | apps/frontend/src/components/pages/ponto-page.tsx:894 | onClick | PontoPage | `{() => handleAvaliarSolicitacao(r.id, true)}` |
| UI-0408 | apps/frontend/src/components/pages/ponto-page.tsx:950 | onClick | PontoPage | `{() => openHorarioModal(emp)}` |
| UI-0409 | apps/frontend/src/components/pages/ponto-page.tsx:982 | onChange | PontoPage | `{(e) => setVtMonth(e.target.value)}` |
| UI-0410 | apps/frontend/src/components/pages/ponto-page.tsx:1001 | onSubmit | PontoPage | `{handleCreateHoliday}` |
| UI-0411 | apps/frontend/src/components/pages/ponto-page.tsx:1009 | onChange | PontoPage | `{(e) => setNewHolidayDate(e.target.value)}` |
| UI-0412 | apps/frontend/src/components/pages/ponto-page.tsx:1020 | onChange | PontoPage | `{(e) => setNewHolidayDesc(e.target.value)}` |
| UI-0413 | apps/frontend/src/components/pages/ponto-page.tsx:1044 | onClick | PontoPage | `{() => handleDeleteHoliday(h.id)}` |
| UI-0414 | apps/frontend/src/components/pages/ponto-page.tsx:1071 | onClick | PontoPage | `{handleLaunchVT}` |
| UI-0415 | apps/frontend/src/components/pages/ponto-page.tsx:1098 | onChange | PontoPage | `{(e) => {                             if (e.target.checked) {                               setSelectedVTEmployees([...selectedVTEmployees, emp.id]);                             } else {                               setSelectedVTEmployees(selectedVT` |
| UI-0416 | apps/frontend/src/components/pages/ponto-page.tsx:1134 | onClick | PontoPage | `{() => setIsAjusteModalOpen(false)}` |
| UI-0417 | apps/frontend/src/components/pages/ponto-page.tsx:1148 | onClick | PontoPage | `{() => setIsAjusteModalOpen(false)}` |
| UI-0418 | apps/frontend/src/components/pages/ponto-page.tsx:1153 | onSubmit | PontoPage | `{handleSolicitarAjuste}` |
| UI-0419 | apps/frontend/src/components/pages/ponto-page.tsx:1160 | onChange | PontoPage | `{(e) => setAjusteDia(e.target.value)}` |
| UI-0420 | apps/frontend/src/components/pages/ponto-page.tsx:1171 | onChange | PontoPage | `{(e) => setAjusteEntrada(e.target.value)}` |
| UI-0421 | apps/frontend/src/components/pages/ponto-page.tsx:1181 | onChange | PontoPage | `{(e) => setAjusteSaida(e.target.value)}` |
| UI-0422 | apps/frontend/src/components/pages/ponto-page.tsx:1194 | onChange | PontoPage | `{(e) => setAjusteJustificativa(e.target.value)}` |
| UI-0423 | apps/frontend/src/components/pages/ponto-page.tsx:1202 | onClick | PontoPage | `{() => setIsAjusteModalOpen(false)}` |
| UI-0424 | apps/frontend/src/components/pages/ponto-page.tsx:1224 | onClick | PontoPage | `{() => setIsHorarioModalOpen(false)}` |
| UI-0425 | apps/frontend/src/components/pages/ponto-page.tsx:1238 | onClick | PontoPage | `{() => { setIsHorarioModalOpen(false); setSelectedEmp(null); }}` |
| UI-0426 | apps/frontend/src/components/pages/ponto-page.tsx:1243 | onSubmit | PontoPage | `{handleSaveSchedule}` |
| UI-0427 | apps/frontend/src/components/pages/ponto-page.tsx:1251 | onChange | PontoPage | `{(e) => setHorarioEntrada(e.target.value)}` |
| UI-0428 | apps/frontend/src/components/pages/ponto-page.tsx:1262 | onChange | PontoPage | `{(e) => setHorarioSaida(e.target.value)}` |
| UI-0429 | apps/frontend/src/components/pages/ponto-page.tsx:1275 | onChange | PontoPage | `{(e) => setCustoVT(e.target.value)}` |
| UI-0430 | apps/frontend/src/components/pages/ponto-page.tsx:1285 | onClick | PontoPage | `{() => { setIsHorarioModalOpen(false); setSelectedEmp(null); }}` |
| UI-0431 | apps/frontend/src/components/pages/ponto-page.tsx:1310 | onClose | PontoPage | `{() => {                 if (webcamStream) {                   webcamStream.getTracks().forEach((track) => track.stop());                 }                 setWebcamStream(null);                 setIsWebcamModalOpen(false);               }}` |
| UI-0432 | apps/frontend/src/components/pages/ponto-page.tsx:1317 | onCapture | PontoPage | `{async () => {                 setCapturing(true);                 const video = videoRef.current;                 let photoBase64 = "";                 if (video) {                   try {                     const canvas = document.createElement("c` |
| UI-0433 | apps/frontend/src/components/pages/ponto-page.tsx:1351 | onClick | PontoPage | `{() => setIsLightboxOpen(false)}` |
| UI-0434 | apps/frontend/src/components/pages/ponto-page.tsx:1362 | onClick | PontoPage | `{() => setIsLightboxOpen(false)}` |
| UI-0435 | apps/frontend/src/components/pages/ponto-page.tsx:1403 | onClick | WebcamModal | `{onClose}` |
| UI-0436 | apps/frontend/src/components/pages/ponto-page.tsx:1428 | onClick | WebcamModal | `{onClose}` |
| UI-0437 | apps/frontend/src/components/pages/ponto-page.tsx:1437 | onClick | WebcamModal | `{onCapture}` |
| UI-0438 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:207 | onClick | PortalDashboardPage | `{() => pacienteId && loadData(pacienteId)}` |
| UI-0439 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:207 | onClick | PortalDashboardPage | `{handleLogout}` |
| UI-0440 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:216 | onFinish | PortalDashboardPage | `{() => setShowSplash(false)}` |
| UI-0441 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:262 | onOpenProfile | PortalDashboardPage | `{() => setActiveNavTab("perfil")}` |
| UI-0442 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:263 | onContactSupport | PortalDashboardPage | `{() => openWhatsApp()}` |
| UI-0443 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:279 | onOpenFamilyProfile | PortalDashboardPage | `{() => setActiveNavTab("familia")}` |
| UI-0444 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:280 | onSelectAction | PortalDashboardPage | `{(actionKey) => {                 switch (actionKey) {                   case "agenda":                     setActiveNavTab("agenda");                     break;                   case "evolucao":                     setActiveModal("jornada");       ` |
| UI-0445 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:302 | onSeeAllAppointments | PortalDashboardPage | `{() => setActiveNavTab("agenda")}` |
| UI-0446 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:303 | onOpenAppointmentDetails | PortalDashboardPage | `{(app) => {                 setSelectedAppointment(app);                 setActiveModal("detalhes");               }}` |
| UI-0447 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:307 | onOpenScheduling | PortalDashboardPage | `{handleOpenScheduling}` |
| UI-0448 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:318 | onOpenWhatsApp | PortalDashboardPage | `{openWhatsApp}` |
| UI-0449 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:327 | onOpenScheduling | PortalDashboardPage | `{handleOpenScheduling}` |
| UI-0450 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:328 | onRefresh | PortalDashboardPage | `{() => pacienteId && loadData(pacienteId)}` |
| UI-0451 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:329 | onOpenWhatsApp | PortalDashboardPage | `{openWhatsApp}` |
| UI-0452 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:338 | onCompleteExercise | PortalDashboardPage | `{handleCompleteExercise}` |
| UI-0453 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:347 | onOpenFinance | PortalDashboardPage | `{() => setActiveNavTab("financeiro")}` |
| UI-0454 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:348 | onLogout | PortalDashboardPage | `{handleLogout}` |
| UI-0455 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:349 | onOpenWhatsApp | PortalDashboardPage | `{openWhatsApp}` |
| UI-0456 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:359 | onOpenPix | PortalDashboardPage | `{openPixPayment}` |
| UI-0457 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:371 | onChangeTab | PortalDashboardPage | `{(tabId) => setActiveNavTab(tabId)}` |
| UI-0458 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:378 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0459 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:380 | onCompleteExercise | PortalDashboardPage | `{handleCompleteExercise}` |
| UI-0460 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:385 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0461 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:391 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0462 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:393 | onOpenPix | PortalDashboardPage | `{openPixPayment}` |
| UI-0463 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:398 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0464 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:404 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0465 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:406 | onSubmit | PortalDashboardPage | `{handleScheduleSubmit}` |
| UI-0466 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:411 | onClose | PortalDashboardPage | `{() => setActiveModal(null)}` |
| UI-0467 | apps/frontend/src/components/pages/portal-dashboard-page.tsx:414 | onWhatsApp | PortalDashboardPage | `{openWhatsApp}` |
| UI-0468 | apps/frontend/src/components/pages/portal-login-page.tsx:82 | onSubmit | PortalLoginPage | `{handleSubmit}` |
| UI-0469 | apps/frontend/src/components/pages/portal-login-page.tsx:103 | onChange | PortalLoginPage | `{(e) => setEmail(e.target.value)}` |
| UI-0470 | apps/frontend/src/components/pages/portal-login-page.tsx:128 | onChange | PortalLoginPage | `{(e) => setPassword(e.target.value)}` |
| UI-0471 | apps/frontend/src/components/pages/profissionais/profissional-card.tsx:115 | onClick | ProfissionalCard | `{() => onSelectProf(prof)}` |
| UI-0472 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:188 | onClick | ProfissionalModal | `{onClose}` |
| UI-0473 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:206 | onClick | ProfissionalModal | `{onClose}` |
| UI-0474 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:222 | onClick | ProfissionalModal | `{() => setActiveTab(tab.id)}` |
| UI-0475 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:238 | onSubmit | ProfissionalModal | `{handleSubmit}` |
| UI-0476 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:252 | onChange | ProfissionalModal | `{(e) => setNome(e.target.value)}` |
| UI-0477 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:264 | onChange | ProfissionalModal | `{(e) => setCpfCnpj(e.target.value)}` |
| UI-0478 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:276 | onChange | ProfissionalModal | `{(e) => setTelefone(e.target.value)}` |
| UI-0479 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:289 | onChange | ProfissionalModal | `{(e) => setEmail(e.target.value)}` |
| UI-0480 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:305 | onChange | ProfissionalModal | `{(e) => handleCepChange(e.target.value)}` |
| UI-0481 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:315 | onChange | ProfissionalModal | `{(e) => setLogradouro(e.target.value)}` |
| UI-0482 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:328 | onChange | ProfissionalModal | `{(e) => setNumero(e.target.value)}` |
| UI-0483 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:338 | onChange | ProfissionalModal | `{(e) => setComplemento(e.target.value)}` |
| UI-0484 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:351 | onChange | ProfissionalModal | `{(e) => setBairro(e.target.value)}` |
| UI-0485 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:361 | onChange | ProfissionalModal | `{(e) => setCidade(e.target.value)}` |
| UI-0486 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:372 | onChange | ProfissionalModal | `{(e) => setUf(e.target.value)}` |
| UI-0487 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:388 | onChange | ProfissionalModal | `{(e) => setTipo(e.target.value)}` |
| UI-0488 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:408 | onChange | ProfissionalModal | `{(e) => setNewEspecialidade(e.target.value)}` |
| UI-0489 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:409 | onKeyDown | ProfissionalModal | `{(e) => {                             if (e.key === "Enter") {                               e.preventDefault();                               addEspecialidade(newEspecialidade);                             }                           }}` |
| UI-0490 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:419 | onClick | ProfissionalModal | `{() => addEspecialidade(newEspecialidade)}` |
| UI-0491 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:433 | onClick | ProfissionalModal | `{() => addEspecialidade(esp)}` |
| UI-0492 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:452 | onClick | ProfissionalModal | `{() => removeEspecialidade(idx)}` |
| UI-0493 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:471 | onChange | ProfissionalModal | `{(e) => setFormacao(e.target.value)}` |
| UI-0494 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:483 | onChange | ProfissionalModal | `{(e) => setRegistro(e.target.value)}` |
| UI-0495 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:494 | onChange | ProfissionalModal | `{(e) => setOrgaoRegistro(e.target.value)}` |
| UI-0496 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:510 | onChange | ProfissionalModal | `{(e) => setTipoContrato(e.target.value)}` |
| UI-0497 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:526 | onChange | ProfissionalModal | `{(e) => setCargaHoraria(e.target.value)}` |
| UI-0498 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:537 | onChange | ProfissionalModal | `{(e) => setSalarioBase(e.target.value)}` |
| UI-0499 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:548 | onChange | ProfissionalModal | `{(e) => setComissaoPorcentagem(e.target.value)}` |
| UI-0500 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:559 | onChange | ProfissionalModal | `{(e) => setChavePix(e.target.value)}` |
| UI-0501 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:575 | onChange | ProfissionalModal | `{(e) => setBio(e.target.value)}` |
| UI-0502 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:587 | onChange | ProfissionalModal | `{(e) => setCor(e.target.value)}` |
| UI-0503 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:605 | onClick | ProfissionalModal | `{() => {                         if (activeTab === "registro") setActiveTab("dados");                         else if (activeTab === "contrato") setActiveTab("registro");                         else if (activeTab === "perfil") setActiveTab("contrato` |
| UI-0504 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:618 | onClick | ProfissionalModal | `{() => {                         if (activeTab === "dados") setActiveTab("registro");                         else if (activeTab === "registro") setActiveTab("contrato");                         else if (activeTab === "contrato") setActiveTab("perfil` |
| UI-0505 | apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:633 | onClick | ProfissionalModal | `{onClose}` |
| UI-0506 | apps/frontend/src/components/pages/profissionais-page.tsx:188 | onClick | ProfissionaisPage | `{() => setIsNewModalOpen(true)}` |
| UI-0507 | apps/frontend/src/components/pages/profissionais-page.tsx:206 | onChange | ProfissionaisPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0508 | apps/frontend/src/components/pages/profissionais-page.tsx:215 | onClick | ProfissionaisPage | `{() => setActiveSpecialty(tipo)}` |
| UI-0509 | apps/frontend/src/components/pages/profissionais-page.tsx:241 | onSelectProf | ProfissionaisPage | `{(p) => setSelectedProf(p)}` |
| UI-0510 | apps/frontend/src/components/pages/profissionais-page.tsx:257 | onClick | ProfissionaisPage | `{() => setSelectedProf(null)}` |
| UI-0511 | apps/frontend/src/components/pages/profissionais-page.tsx:284 | onClick | ProfissionaisPage | `{() => setSelectedProf(null)}` |
| UI-0512 | apps/frontend/src/components/pages/profissionais-page.tsx:443 | onClose | ProfissionaisPage | `{() => setIsNewModalOpen(false)}` |
| UI-0513 | apps/frontend/src/components/pages/profissionais-page.tsx:444 | onSubmit | ProfissionaisPage | `{handleCreateProf}` |
| UI-0514 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:225 | onChange | TabAtividades | `{(e) => setSearchQuery(e.target.value)}` |
| UI-0515 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:234 | onClick | TabAtividades | `{() => setSelectedCategory(tab.id)}` |
| UI-0516 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:318 | onClick | TabAtividades | `{() => setPreviewMedia(rec)}` |
| UI-0517 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:329 | onClick | TabAtividades | `{() => handleDeleteRecurso(rec.id, rec.titulo)}` |
| UI-0518 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:351 | onClick | TabAtividades | `{() => setPreviewMedia(null)}` |
| UI-0519 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:374 | onClick | TabAtividades | `{() => setPreviewMedia(null)}` |
| UI-0520 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:395 | onClick | TabAtividades | `{()=>openMaterial(previewMedia.url,previewMedia.titulo).catch(()=>toast.error("Não foi possível abrir o vídeo."))}` |
| UI-0521 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:410 | onClick | TabAtividades | `{() => openMaterial(previewMedia.url, previewMedia.titulo).catch(()=>toast.error("Não foi possível baixar o documento."))}` |
| UI-0522 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:486 | onClick | TabAtividades | `{() => setPreviewMedia(null)}` |
| UI-0523 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:501 | onClick | TabAtividades | `{() => setIsNewRecursoModalOpen(false)}` |
| UI-0524 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:516 | onClick | TabAtividades | `{() => setIsNewRecursoModalOpen(false)}` |
| UI-0525 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:523 | onSubmit | TabAtividades | `{handleCreateRecurso}` |
| UI-0526 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:529 | onDragOver | TabAtividades | `{handleDragOver}` |
| UI-0527 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:530 | onDrop | TabAtividades | `{handleDropFile}` |
| UI-0528 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:559 | onClick | TabAtividades | `{() => setUploadedFileName("")}` |
| UI-0529 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:576 | onChange | TabAtividades | `{(e) => setRecTitulo(e.target.value)}` |
| UI-0530 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:586 | onChange | TabAtividades | `{(e) => setRecTipo(e.target.value)}` |
| UI-0531 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:602 | onChange | TabAtividades | `{(e) => setRecUrl(e.target.value)}` |
| UI-0532 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:614 | onChange | TabAtividades | `{(e) => setRecDescricao(e.target.value)}` |
| UI-0533 | apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:625 | onClick | TabAtividades | `{() => setIsNewRecursoModalOpen(false)}` |
| UI-0534 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:83 | onClick | TabAvaliacoes | `{() => setActiveAvaliacao(av)}` |
| UI-0535 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:143 | onClick | TabAvaliacoes | `{() => setIsNewAvaliacaoModalOpen(false)}` |
| UI-0536 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:157 | onClick | TabAvaliacoes | `{() => setIsNewAvaliacaoModalOpen(false)}` |
| UI-0537 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:164 | onSubmit | TabAvaliacoes | `{handleCreateAvaliacao}` |
| UI-0538 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:169 | onChange | TabAvaliacoes | `{(e) => setNewTipo(e.target.value)}` |
| UI-0539 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:186 | onChange | TabAvaliacoes | `{(e) => setNewQ1(e.target.value)}` |
| UI-0540 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:198 | onChange | TabAvaliacoes | `{(e) => setNewQ2(e.target.value)}` |
| UI-0541 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:209 | onChange | TabAvaliacoes | `{(e) => setNewConclusao(e.target.value)}` |
| UI-0542 | apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:218 | onClick | TabAvaliacoes | `{() => setIsNewAvaliacaoModalOpen(false)}` |
| UI-0543 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:227 | onChange | TabEvolucoes | `{(e) => setSearchHistoryTerm(e.target.value)}` |
| UI-0544 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:241 | onClick | TabEvolucoes | `{() => setSelectedSpecialty(spec)}` |
| UI-0545 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:314 | onClick | TabEvolucoes | `{() => handleCopyOrientations(pr.orientacoesPais)}` |
| UI-0546 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:322 | onClick | TabEvolucoes | `{() => handleGenerateAiSummary(pr.id, pr)}` |
| UI-0547 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:346 | onClick | TabEvolucoes | `{() =>                           setExpandedAiSummaries({                             ...expandedAiSummaries,                             [pr.id]: "",                           })                         }` |
| UI-0548 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:461 | onClick | TabEvolucoes | `{() => setIsModalOpen(false)}` |
| UI-0549 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:480 | onClick | TabEvolucoes | `{() => setIsModalOpen(false)}` |
| UI-0550 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:488 | onSubmit | TabEvolucoes | `{handleCreateProntuario}` |
| UI-0551 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:499 | onChange | TabEvolucoes | `{(e) => setQueixa(e.target.value)}` |
| UI-0552 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:513 | onChange | TabEvolucoes | `{(e) => setObjetivos(e.target.value)}` |
| UI-0553 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:527 | onChange | TabEvolucoes | `{(e) => setAtividades(e.target.value)}` |
| UI-0554 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:541 | onChange | TabEvolucoes | `{(e) => setResultados(e.target.value)}` |
| UI-0555 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:555 | onChange | TabEvolucoes | `{(e) => setComportamento(e.target.value)}` |
| UI-0556 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:569 | onChange | TabEvolucoes | `{(e) => setOrientacoes(e.target.value)}` |
| UI-0557 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:583 | onChange | TabEvolucoes | `{(e) => setProximaMeta(e.target.value)}` |
| UI-0558 | apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:592 | onClick | TabEvolucoes | `{() => setIsModalOpen(false)}` |
| UI-0559 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:75 | onClick | TabFrequencia | `{() => {                       setSelectedFreq(f);                       setNewFreqStatus(f.status);                       setNewFreqJustificativa(f.justificativa);                     }}` |
| UI-0560 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:100 | onClick | TabFrequencia | `{() => setSelectedFreq(null)}` |
| UI-0561 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:115 | onClick | TabFrequencia | `{() => setSelectedFreq(null)}` |
| UI-0562 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:122 | onSubmit | TabFrequencia | `{handleUpdateFrequencia}` |
| UI-0563 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:127 | onChange | TabFrequencia | `{(e) => setNewFreqStatus(e.target.value)}` |
| UI-0564 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:142 | onChange | TabFrequencia | `{(e) => setNewFreqJustificativa(e.target.value)}` |
| UI-0565 | apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:151 | onClick | TabFrequencia | `{() => setSelectedFreq(null)}` |
| UI-0566 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:136 | onClick | TabPlanoTerapeutico | `{() => {                         setEditingMetaId(meta.id);                         setNewProgressoVal(meta.progresso);                         setIsEditProgressoOpen(true);                       }}` |
| UI-0567 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:147 | onClick | TabPlanoTerapeutico | `{() => setSelectedMetaHistory(meta)}` |
| UI-0568 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:208 | onClick | TabPlanoTerapeutico | `{() => setIsEditProgressoOpen(false)}` |
| UI-0569 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:219 | onClick | TabPlanoTerapeutico | `{() => setIsEditProgressoOpen(false)}` |
| UI-0570 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:226 | onSubmit | TabPlanoTerapeutico | `{handleUpdateProgresso}` |
| UI-0571 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:237 | onChange | TabPlanoTerapeutico | `{(e) => setNewProgressoVal(Number(e.target.value))}` |
| UI-0572 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:248 | onChange | TabPlanoTerapeutico | `{(e) => setNewProgressoNota(e.target.value)}` |
| UI-0573 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:257 | onClick | TabPlanoTerapeutico | `{() => setIsEditProgressoOpen(false)}` |
| UI-0574 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:279 | onClick | TabPlanoTerapeutico | `{() => setIsNewMetaModalOpen(false)}` |
| UI-0575 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:290 | onClick | TabPlanoTerapeutico | `{() => setIsNewMetaModalOpen(false)}` |
| UI-0576 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:297 | onSubmit | TabPlanoTerapeutico | `{handleCreateMeta}` |
| UI-0577 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:305 | onChange | TabPlanoTerapeutico | `{(e) => setMetaObjetivo(e.target.value)}` |
| UI-0578 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:316 | onChange | TabPlanoTerapeutico | `{(e) => setMetaDescricao(e.target.value)}` |
| UI-0579 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:328 | onChange | TabPlanoTerapeutico | `{(e) => setMetaPrazo(e.target.value)}` |
| UI-0580 | apps/frontend/src/components/pages/prontuarios/tab-plano-terapeutico.tsx:336 | onClick | TabPlanoTerapeutico | `{() => setIsNewMetaModalOpen(false)}` |
| UI-0581 | apps/frontend/src/components/pages/prontuarios-page.tsx:229 | onChange | ProntuariosPage | `{(e) => {                 setSearchPatientTerm(e.target.value);                 setSearchFocused(true);               }}` |
| UI-0582 | apps/frontend/src/components/pages/prontuarios-page.tsx:233 | onFocus | ProntuariosPage | `{() => setSearchFocused(true)}` |
| UI-0583 | apps/frontend/src/components/pages/prontuarios-page.tsx:239 | onClick | ProntuariosPage | `{() => {                   setSearchPatientTerm("");                   setSearchFocused(false);                 }}` |
| UI-0584 | apps/frontend/src/components/pages/prontuarios-page.tsx:256 | onClick | ProntuariosPage | `{() => setSearchFocused(false)}` |
| UI-0585 | apps/frontend/src/components/pages/prontuarios-page.tsx:268 | onClick | ProntuariosPage | `{() => {                         handleSelectPatient(p.id);                         setSearchPatientTerm("");                         setSearchFocused(false);                       }}` |
| UI-0586 | apps/frontend/src/components/pages/prontuarios-page.tsx:304 | onClick | ProntuariosPage | `{() => setIsModalOpen(true)}` |
| UI-0587 | apps/frontend/src/components/pages/prontuarios-page.tsx:313 | onClick | ProntuariosPage | `{() => setIsNewMetaModalOpen(true)}` |
| UI-0588 | apps/frontend/src/components/pages/prontuarios-page.tsx:322 | onClick | ProntuariosPage | `{() => setIsNewAvaliacaoModalOpen(true)}` |
| UI-0589 | apps/frontend/src/components/pages/prontuarios-page.tsx:331 | onClick | ProntuariosPage | `{() => setIsNewRecursoModalOpen(true)}` |
| UI-0590 | apps/frontend/src/components/pages/prontuarios-page.tsx:367 | onClick | ProntuariosPage | `{() => setActiveTab(tab.id)}` |
| UI-0591 | apps/frontend/src/components/pages/prontuarios-page.tsx:399 | onAddEvolution | ProntuariosPage | `{handleAddEvolution}` |
| UI-0592 | apps/frontend/src/components/pages/prontuarios-page.tsx:409 | onAddMeta | ProntuariosPage | `{handleAddMeta}` |
| UI-0593 | apps/frontend/src/components/pages/prontuarios-page.tsx:410 | onUpdateMetaProgress | ProntuariosPage | `{handleUpdateMetaProgress}` |
| UI-0594 | apps/frontend/src/components/pages/prontuarios-page.tsx:420 | onAddAvaliacao | ProntuariosPage | `{handleAddAvaliacao}` |
| UI-0595 | apps/frontend/src/components/pages/relatorios-page.tsx:108 | onChange | RelatoriosPage | `{(e) => setSearchTerm(e.target.value)}` |
| UI-0596 | apps/frontend/src/components/pages/relatorios-page.tsx:117 | onClick | RelatoriosPage | `{() => setActiveTab(tab)}` |
| UI-0597 | apps/frontend/src/components/pages/relatorios-page.tsx:174 | onClick | RelatoriosPage | `{() => exportReport(rep.id, rep.titulo)}` |
| UI-0598 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:90 | onClick | SalaAssignmentModal | `{onClose}` |
| UI-0599 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:112 | onClick | SalaAssignmentModal | `{onClose}` |
| UI-0600 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:119 | onSubmit | SalaAssignmentModal | `{handleSubmit}` |
| UI-0601 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:126 | onChange | SalaAssignmentModal | `{(e) => setProfissionalId(e.target.value)}` |
| UI-0602 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:148 | onClick | SalaAssignmentModal | `{() => handleToggleDay(day.id)}` |
| UI-0603 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:171 | onChange | SalaAssignmentModal | `{(e) => setHorarioInicio(e.target.value)}` |
| UI-0604 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:182 | onChange | SalaAssignmentModal | `{(e) => setHorarioFim(e.target.value)}` |
| UI-0605 | apps/frontend/src/components/pages/salas/sala-assignment-modal.tsx:192 | onClick | SalaAssignmentModal | `{onClose}` |
| UI-0606 | apps/frontend/src/components/pages/salas/sala-card.tsx:110 | onClick | SalaCard | `{() => onViewDetails(sala)}` |
| UI-0607 | apps/frontend/src/components/pages/salas/sala-card.tsx:118 | onClick | SalaCard | `{() => onDelete(sala.id)}` |
| UI-0608 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:49 | onClick | SalaDetailsModal | `{onClose}` |
| UI-0609 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:72 | onClick | SalaDetailsModal | `{onClose}` |
| UI-0610 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:125 | onClick | SalaDetailsModal | `{onAddAssignment}` |
| UI-0611 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:173 | onClick | SalaDetailsModal | `{() => onReplaceDoctor(aloc)}` |
| UI-0612 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:182 | onClick | SalaDetailsModal | `{() => onEditAssignment(aloc)}` |
| UI-0613 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:191 | onClick | SalaDetailsModal | `{() => onDeleteAssignment(aloc.id)}` |
| UI-0614 | apps/frontend/src/components/pages/salas/sala-details-modal.tsx:217 | onClick | SalaDetailsModal | `{onClose}` |
| UI-0615 | apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx:37 | onClick | SalaReplaceDoctorModal | `{onClose}` |
| UI-0616 | apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx:57 | onClick | SalaReplaceDoctorModal | `{onClose}` |
| UI-0617 | apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx:64 | onSubmit | SalaReplaceDoctorModal | `{handleSubmit}` |
| UI-0618 | apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx:80 | onChange | SalaReplaceDoctorModal | `{(e) => setSelectedDoctorId(e.target.value)}` |
| UI-0619 | apps/frontend/src/components/pages/salas/sala-replace-doctor-modal.tsx:99 | onClick | SalaReplaceDoctorModal | `{onClose}` |
| UI-0620 | apps/frontend/src/components/pages/salas-page.tsx:205 | onClick | SalasPage | `{() => setIsNewModalOpen(true)}` |
| UI-0621 | apps/frontend/src/components/pages/salas-page.tsx:226 | onViewDetails | SalasPage | `{(s) => setSelectedSala(s)}` |
| UI-0622 | apps/frontend/src/components/pages/salas-page.tsx:227 | onDelete | SalasPage | `{handleDeleteSala}` |
| UI-0623 | apps/frontend/src/components/pages/salas-page.tsx:245 | onClose | SalasPage | `{() => setSelectedSala(null)}` |
| UI-0624 | apps/frontend/src/components/pages/salas-page.tsx:246 | onAddAssignment | SalasPage | `{() => {               setEditingAssignment(null);               setIsAssignModalOpen(true);             }}` |
| UI-0625 | apps/frontend/src/components/pages/salas-page.tsx:250 | onEditAssignment | SalasPage | `{(as) => {               setEditingAssignment(as);               setIsAssignModalOpen(true);             }}` |
| UI-0626 | apps/frontend/src/components/pages/salas-page.tsx:254 | onDeleteAssignment | SalasPage | `{handleDeleteAssignment}` |
| UI-0627 | apps/frontend/src/components/pages/salas-page.tsx:255 | onReplaceDoctor | SalasPage | `{(as) => {               setReplacingAssignment(as);             }}` |
| UI-0628 | apps/frontend/src/components/pages/salas-page.tsx:268 | onClose | SalasPage | `{() => {               setIsAssignModalOpen(false);               setEditingAssignment(null);             }}` |
| UI-0629 | apps/frontend/src/components/pages/salas-page.tsx:272 | onSave | SalasPage | `{handleSaveAssignment}` |
| UI-0630 | apps/frontend/src/components/pages/salas-page.tsx:283 | onClose | SalasPage | `{() => setReplacingAssignment(null)}` |
| UI-0631 | apps/frontend/src/components/pages/salas-page.tsx:284 | onReplace | SalasPage | `{handleReplaceDoctor}` |
| UI-0632 | apps/frontend/src/components/pages/salas-page.tsx:293 | onClick | SalasPage | `{() => setIsNewModalOpen(false)}` |
| UI-0633 | apps/frontend/src/components/pages/salas-page.tsx:308 | onClick | SalasPage | `{() => setIsNewModalOpen(false)}` |
| UI-0634 | apps/frontend/src/components/pages/salas-page.tsx:315 | onSubmit | SalasPage | `{handleCreateSala}` |
| UI-0635 | apps/frontend/src/components/pages/salas-page.tsx:323 | onChange | SalasPage | `{(e) => setNewNome(e.target.value)}` |
| UI-0636 | apps/frontend/src/components/pages/salas-page.tsx:333 | onChange | SalasPage | `{(e) => setNewDesc(e.target.value)}` |
| UI-0637 | apps/frontend/src/components/pages/salas-page.tsx:346 | onChange | SalasPage | `{(e) => setNewCapac(parseInt(e.target.value) \|\| 1)}` |
| UI-0638 | apps/frontend/src/components/pages/salas-page.tsx:355 | onChange | SalasPage | `{(e) => setNewStatus(e.target.value)}` |
| UI-0639 | apps/frontend/src/components/pages/salas-page.tsx:372 | onChange | SalasPage | `{(e) => setNewCor(e.target.value)}` |
| UI-0640 | apps/frontend/src/components/pages/salas-page.tsx:382 | onClick | SalasPage | `{() => setIsNewModalOpen(false)}` |
| UI-0641 | apps/frontend/src/components/payment-code.tsx:10 | onClick | PaymentCode | `{()=>navigator.clipboard.writeText(data.payload).then(()=>toast.success('Código copiado.')).catch(()=>toast.error('Selecione e copie o código acima.'))}` |
| UI-0642 | apps/frontend/src/components/payment-settings.tsx:13 | onSubmit | PaymentSettings | `{async e=>{e.preventDefault();setSaving(true);try{await api.put('/financeiro/configuracao-pagamentos',values);toast.success('Dados institucionais salvos.');}catch(e:any){toast.error(e.response?.data?.message \|\| 'Apenas a administração pode alterar es` |
| UI-0643 | apps/frontend/src/components/payment-settings.tsx:13 | onChange | PaymentSettings | `{e=>setValues({...values,[key]:e.target.value})}` |
| UI-0644 | apps/frontend/src/components/payment-settings.tsx:13 | onClick | PaymentSettings | `{loadStatus}` |
| UI-0645 | apps/frontend/src/components/payment-settings.tsx:13 | onClick | PaymentSettings | `{()=>api.post('/comunicacao/integracoes/verificar-email').then(()=>toast.success('Conexão SMTP validada.')).catch(e=>toast.error(e.response?.data?.message \|\| 'Não foi possível verificar o SMTP.'))}` |
| UI-0646 | apps/frontend/src/components/portal/portal-bottom-nav.tsx:59 | onClick | PortalBottomNav | `{() => handleTabClick(item.id)}` |
| UI-0647 | apps/frontend/src/components/portal/portal-confetti.tsx:38 | onExitComplete | PortalConfetti | `{onComplete}` |
| UI-0648 | apps/frontend/src/components/portal/portal-family-card.tsx:24 | onClick | PortalFamilyCard | `{onOpenFamilyProfile}` |
| UI-0649 | apps/frontend/src/components/portal/portal-header.tsx:89 | onClick | PortalHeader | `{handleToggleSound}` |
| UI-0650 | apps/frontend/src/components/portal/portal-header.tsx:105 | onClick | PortalHeader | `{handleNotifications}` |
| UI-0651 | apps/frontend/src/components/portal/portal-header.tsx:119 | onClick | PortalHeader | `{onOpenProfile}` |
| UI-0652 | apps/frontend/src/components/portal/portal-mascot-companion.tsx:85 | onClick | PortalMascotCompanion | `{handleClick}` |
| UI-0653 | apps/frontend/src/components/portal/portal-modals.tsx:55 | onClick | PortalExercisesModal | `{onClose}` |
| UI-0654 | apps/frontend/src/components/portal/portal-modals.tsx:78 | onClick | PortalExercisesModal | `{() => onCompleteExercise(ex)}` |
| UI-0655 | apps/frontend/src/components/portal/portal-modals.tsx:134 | onClick | PortalJourneyModal | `{onClose}` |
| UI-0656 | apps/frontend/src/components/portal/portal-modals.tsx:196 | onClick | PortalFinanceModal | `{onClose}` |
| UI-0657 | apps/frontend/src/components/portal/portal-modals.tsx:220 | onClick | PortalFinanceModal | `{() => onOpenPix(f)}` |
| UI-0658 | apps/frontend/src/components/portal/portal-modals.tsx:253 | onClick | PortalPixModal | `{onClose}` |
| UI-0659 | apps/frontend/src/components/portal/portal-modals.tsx:306 | onClick | PortalSchedulingModal | `{onClose}` |
| UI-0660 | apps/frontend/src/components/portal/portal-modals.tsx:311 | onSubmit | PortalSchedulingModal | `{handleSubmit}` |
| UI-0661 | apps/frontend/src/components/portal/portal-modals.tsx:316 | onChange | PortalSchedulingModal | `{(e) => setSchedProf(e.target.value)}` |
| UI-0662 | apps/frontend/src/components/portal/portal-modals.tsx:334 | onChange | PortalSchedulingModal | `{(e) => setSchedDate(e.target.value)}` |
| UI-0663 | apps/frontend/src/components/portal/portal-modals.tsx:343 | onChange | PortalSchedulingModal | `{(e) => setSchedTime(e.target.value)}` |
| UI-0664 | apps/frontend/src/components/portal/portal-modals.tsx:354 | onClick | PortalSchedulingModal | `{() => setSchedTipo("PRESENCIAL")}` |
| UI-0665 | apps/frontend/src/components/portal/portal-modals.tsx:366 | onClick | PortalSchedulingModal | `{() => setSchedTipo("ONLINE")}` |
| UI-0666 | apps/frontend/src/components/portal/portal-modals.tsx:384 | onChange | PortalSchedulingModal | `{(e) => setSchedObs(e.target.value)}` |
| UI-0667 | apps/frontend/src/components/portal/portal-modals.tsx:438 | onClick | PortalDetailsModal | `{onClose}` |
| UI-0668 | apps/frontend/src/components/portal/portal-modals.tsx:468 | onClick | PortalDetailsModal | `{() =>                 onWhatsApp(                   `Olá, gostaria de verificar o agendamento de ${childName} do dia ${formatDate(                     selectedAppointment.data                   )}.`                 )               }` |
| UI-0669 | apps/frontend/src/components/portal/portal-mood-checkin.tsx:109 | onClick | PortalMoodCheckin | `{() => setCollapsed(!collapsed)}` |
| UI-0670 | apps/frontend/src/components/portal/portal-mood-checkin.tsx:151 | onClick | PortalMoodCheckin | `{() => handleSelect(m)}` |
| UI-0671 | apps/frontend/src/components/portal/portal-primary-action.tsx:20 | onClick | PortalPrimaryAction | `{onClick}` |
| UI-0672 | apps/frontend/src/components/portal/portal-quick-actions.tsx:129 | onClick | PortalQuickActions | `{() => handleCardClick(item.actionKey)}` |
| UI-0673 | apps/frontend/src/components/portal/portal-splash-screen.tsx:252 | onClick | PortalSplashScreen | `{handleHeartTap}` |
| UI-0674 | apps/frontend/src/components/portal/portal-splash-screen.tsx:587 | onClick | PortalSplashScreen | `{handleHeartTap}` |
| UI-0675 | apps/frontend/src/components/portal/portal-upcoming-section.tsx:66 | onClick | PortalUpcomingSection | `{onSeeAll}` |
| UI-0676 | apps/frontend/src/components/portal/portal-upcoming-section.tsx:80 | onClick | PortalUpcomingSection | `{() => onOpenDetails(appointment)}` |
| UI-0677 | apps/frontend/src/components/portal/portal-welcome-hero.tsx:84 | onClick | PortalWelcomeHero | `{handleMascotClick}` |
| UI-0678 | apps/frontend/src/components/portal/portal-welcome-hero.tsx:99 | onClick | PortalWelcomeHero | `{handleMascotClick}` |
| UI-0679 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:84 | onClick | PortalAgendaScreen | `{onOpenScheduling}` |
| UI-0680 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:95 | onClick | PortalAgendaScreen | `{() => setFilter("proximas")}` |
| UI-0681 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:106 | onClick | PortalAgendaScreen | `{() => setFilter("historico")}` |
| UI-0682 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:196 | onClick | PortalAgendaScreen | `{() => handleConfirmAttendance(ag.id)}` |
| UI-0683 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:204 | onClick | PortalAgendaScreen | `{() =>                         onOpenWhatsApp(                           `Olá, preciso solicitar remarcação da consulta de ${formatDate(                             ag.data                           )} às ${agDate.toLocaleTimeString("pt-BR", { hour: ` |
| UI-0684 | apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:238 | onComplete | PortalAgendaScreen | `{() => setShowConfetti(false)}` |
| UI-0685 | apps/frontend/src/components/portal/screens/portal-content-screen.tsx:13 | onClick | PortalContentScreen | `{()=>openMaterial(ex.url \|\| ex.caminho,ex.titulo).catch(()=>toast.error("Não foi possível abrir o material."))}` |
| UI-0686 | apps/frontend/src/components/portal/screens/portal-content-screen.tsx:13 | onClick | PortalContentScreen | `{()=>onCompleteExercise(ex)}` |
| UI-0687 | apps/frontend/src/components/portal/screens/portal-content-screen.tsx:14 | onClick | PortalContentScreen | `{()=>openMaterial(file.caminho,file.nomeOriginal \|\| file.nome).catch(()=>toast.error("Não foi possível abrir o documento."))}` |
| UI-0688 | apps/frontend/src/components/portal/screens/portal-family-screen.tsx:11 | onClick | PortalFamilyScreen | `{()=>onOpenWhatsApp()}` |
| UI-0689 | apps/frontend/src/components/portal/screens/portal-finance-screen.tsx:10 | onClick | PortalFinanceScreen | `{()=>downloadDocument(`/financeiro/${item.id}/recibo`,`recibo-${item.id}.pdf`).catch(()=>toast.error("Recibo indisponível. Consulte a recepção."))}` |
| UI-0690 | apps/frontend/src/components/portal/screens/portal-finance-screen.tsx:10 | onClick | PortalFinanceScreen | `{()=>onOpenPix(item)}` |
| UI-0691 | apps/frontend/src/components/portal/screens/portal-home-screen.tsx:57 | onOpenFamilyProfile | PortalHomeScreen | `{onOpenFamilyProfile}` |
| UI-0692 | apps/frontend/src/components/portal/screens/portal-home-screen.tsx:67 | onSelectAction | PortalHomeScreen | `{onSelectAction}` |
| UI-0693 | apps/frontend/src/components/portal/screens/portal-home-screen.tsx:73 | onSeeAll | PortalHomeScreen | `{onSeeAllAppointments}` |
| UI-0694 | apps/frontend/src/components/portal/screens/portal-home-screen.tsx:74 | onOpenDetails | PortalHomeScreen | `{onOpenAppointmentDetails}` |
| UI-0695 | apps/frontend/src/components/portal/screens/portal-home-screen.tsx:79 | onClick | PortalHomeScreen | `{onOpenScheduling}` |
| UI-0696 | apps/frontend/src/components/portal/screens/portal-profile-screen.tsx:5 | onClick | PortalProfileScreen | `{onOpenFinance}` |
| UI-0697 | apps/frontend/src/components/portal/screens/portal-profile-screen.tsx:5 | onClick | PortalProfileScreen | `{()=>onOpenWhatsApp()}` |
| UI-0698 | apps/frontend/src/components/portal/screens/portal-profile-screen.tsx:5 | onClick | PortalProfileScreen | `{onLogout}` |
| UI-0699 | apps/landingpage/src/app/page.tsx:111 | onChat | Home | `{handleOpenLeadModal}` |
| UI-0700 | apps/landingpage/src/app/page.tsx:119 | onClick | Home | `{() => setLeadModalOpen(false)}` |
| UI-0701 | apps/landingpage/src/app/page.tsx:140 | onClick | Home | `{() => setLeadModalOpen(false)}` |
| UI-0702 | apps/landingpage/src/app/page.tsx:150 | onSubmit | Home | `{handleSubmitLeadForm}` |
| UI-0703 | apps/landingpage/src/app/page.tsx:160 | onChange | Home | `{(e) =>                       setLeadForm({ ...leadForm, nomeCrianca: e.target.value })                     }` |
| UI-0704 | apps/landingpage/src/app/page.tsx:180 | onChange | Home | `{(e) =>                         setLeadForm({ ...leadForm, idade: e.target.value })                       }` |
| UI-0705 | apps/landingpage/src/app/page.tsx:199 | onChange | Home | `{(e) =>                         setLeadForm({ ...leadForm, telefone: e.target.value })                       }` |
| UI-0706 | apps/landingpage/src/app/page.tsx:219 | onChange | Home | `{(e) =>                       setLeadForm({ ...leadForm, queixa: e.target.value })                     }` |
| UI-0707 | apps/landingpage/src/app/page.tsx:236 | onChange | Home | `{(e) =>                       setLeadForm({ ...leadForm, periodo: e.target.value })                     }` |
| UI-0708 | apps/landingpage/src/app/page.tsx:250 | onClick | Home | `{() => setLeadModalOpen(false)}` |
| UI-0709 | apps/landingpage/src/components/About.tsx:32 | onError | About | `{(e) => {                 e.currentTarget.src = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=650";               }}` |
| UI-0710 | apps/landingpage/src/components/About.tsx:80 | onClick | About | `{onAgendar}` |
| UI-0711 | apps/landingpage/src/components/Blog.tsx:66 | onClick | Blog | `{() => setSelectedPost(posts[0])}` |
| UI-0712 | apps/landingpage/src/components/Blog.tsx:104 | onClick | Blog | `{() => setSelectedPost(post)}` |
| UI-0713 | apps/landingpage/src/components/Blog.tsx:149 | onClick | Blog | `{() => setSelectedPost(null)}` |
| UI-0714 | apps/landingpage/src/components/Blog.tsx:161 | onClick | Blog | `{() => setSelectedPost(null)}` |
| UI-0715 | apps/landingpage/src/components/Blog.tsx:236 | onClick | Blog | `{() => {                       setSelectedPost(null);                       // Scroll to contact area                       const el = document.getElementById("faq");                       if (el) el.scrollIntoView({ behavior: "smooth" });           ` |
| UI-0716 | apps/landingpage/src/components/CTA.tsx:41 | onClick | CTA | `{onAgendar}` |
| UI-0717 | apps/landingpage/src/components/CTA.tsx:48 | onClick | CTA | `{onChat}` |
| UI-0718 | apps/landingpage/src/components/ChatbotWidget.tsx:122 | onClick | ChatbotWidget | `{() => setChatOpen(true)}` |
| UI-0719 | apps/landingpage/src/components/ChatbotWidget.tsx:147 | onClick | ChatbotWidget | `{() => setChatOpen(false)}` |
| UI-0720 | apps/landingpage/src/components/ChatbotWidget.tsx:156 | onSubmit | ChatbotWidget | `{handleStartChat}` |
| UI-0721 | apps/landingpage/src/components/ChatbotWidget.tsx:167 | onChange | ChatbotWidget | `{(e) => setPhone(e.target.value)}` |
| UI-0722 | apps/landingpage/src/components/ChatbotWidget.tsx:197 | onClick | ChatbotWidget | `{() => speakText(msg.text, idx)}` |
| UI-0723 | apps/landingpage/src/components/ChatbotWidget.tsx:227 | onSubmit | ChatbotWidget | `{handleSendChatMsg}` |
| UI-0724 | apps/landingpage/src/components/ChatbotWidget.tsx:233 | onChange | ChatbotWidget | `{(e) => setChatText(e.target.value)}` |
| UI-0725 | apps/landingpage/src/components/CtaBanner.tsx:36 | onClick | CtaBanner | `{onAgendar}` |
| UI-0726 | apps/landingpage/src/components/CtaBanner.tsx:44 | onClick | CtaBanner | `{onChat}` |
| UI-0727 | apps/landingpage/src/components/Faq.tsx:80 | onClick | Faq | `{() => setActiveFaq(activeFaq === idx ? null : idx)}` |
| UI-0728 | apps/landingpage/src/components/FounderPortrait.tsx:9 | onClick | FounderPortrait | `{()=>setIndex(position)}` |
| UI-0729 | apps/landingpage/src/components/GradientButton.tsx:44 | onClick | GradientButton | `{onClick}` |
| UI-0730 | apps/landingpage/src/components/Header.tsx:25 | onError | Header | `{(e) => {                 e.currentTarget.style.display = 'none';               }}` |
| UI-0731 | apps/landingpage/src/components/Header.tsx:46 | onClick | Header | `{onAgendar}` |
| UI-0732 | apps/landingpage/src/components/Header.tsx:62 | onClick | Header | `{() => setMobileMenuOpen(true)}` |
| UI-0733 | apps/landingpage/src/components/Header.tsx:79 | onClick | Header | `{() => setMobileMenuOpen(false)}` |
| UI-0734 | apps/landingpage/src/components/Header.tsx:87 | onClick | Header | `{() => setMobileMenuOpen(false)}` |
| UI-0735 | apps/landingpage/src/components/Header.tsx:88 | onClick | Header | `{() => setMobileMenuOpen(false)}` |
| UI-0736 | apps/landingpage/src/components/Header.tsx:89 | onClick | Header | `{() => setMobileMenuOpen(false)}` |
| UI-0737 | apps/landingpage/src/components/Header.tsx:90 | onClick | Header | `{() => setMobileMenuOpen(false)}` |
| UI-0738 | apps/landingpage/src/components/Hero.tsx:49 | onClick | Hero | `{onAgendar}` |
| UI-0739 | apps/landingpage/src/components/Hero.tsx:52 | onClick | Hero | `{onChat}` |
| UI-0740 | apps/landingpage/src/components/Hero.tsx:101 | onError | Hero | `{(e) => {                   e.currentTarget.src = "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600";                 }}` |
| UI-0741 | apps/landingpage/src/components/HeroVisual.tsx:22 | onPointerMove | HeroVisual | `{move}` |
| UI-0742 | apps/landingpage/src/components/HeroVisual.tsx:22 | onPointerLeave | HeroVisual | `{reset}` |
| UI-0743 | apps/landingpage/src/components/HeroVisual.tsx:22 | onPointerDown | HeroVisual | `{event=>{ if (!(event.target as HTMLElement).closest("button")) greet(); }}` |
| UI-0744 | apps/landingpage/src/components/HeroVisual.tsx:25 | onClick | HeroVisual | `{greet}` |
| UI-0745 | apps/landingpage/src/components/InteractiveBrandLogo.tsx:9 | onPointerEnter | InteractiveBrandLogo | `{greet}` |
| UI-0746 | apps/landingpage/src/components/InteractiveBrandLogo.tsx:9 | onFocus | InteractiveBrandLogo | `{greet}` |
| UI-0747 | apps/landingpage/src/components/InteractiveBrandLogo.tsx:9 | onClick | InteractiveBrandLogo | `{greet}` |
| UI-0748 | apps/landingpage/src/components/LandingMascot.tsx:21 | onClick | LandingMascot | `{greet}` |
| UI-0749 | apps/landingpage/src/components/Navbar.tsx:54 | onError | Navbar | `{(e) => {                 e.currentTarget.style.display = 'none';               }}` |
| UI-0750 | apps/landingpage/src/components/Navbar.tsx:95 | onClick | Navbar | `{onAgendar}` |
| UI-0751 | apps/landingpage/src/components/Navbar.tsx:110 | onClick | Navbar | `{() => setMobileMenuOpen(true)}` |
| UI-0752 | apps/landingpage/src/components/Navbar.tsx:135 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0753 | apps/landingpage/src/components/Navbar.tsx:143 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0754 | apps/landingpage/src/components/Navbar.tsx:144 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0755 | apps/landingpage/src/components/Navbar.tsx:145 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0756 | apps/landingpage/src/components/Navbar.tsx:146 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0757 | apps/landingpage/src/components/Navbar.tsx:147 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0758 | apps/landingpage/src/components/Navbar.tsx:148 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0759 | apps/landingpage/src/components/Navbar.tsx:149 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0760 | apps/landingpage/src/components/Navbar.tsx:156 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0761 | apps/landingpage/src/components/Navbar.tsx:165 | onClick | Navbar | `{() => setMobileMenuOpen(false)}` |
| UI-0762 | apps/landingpage/src/components/ParallaxSection.tsx:43 | onClick | ParallaxSection | `{onAgendar}` |
| UI-0763 | apps/landingpage/src/components/ReferenceLanding.tsx:116 | onClick | contact | `{onChat}` |
| UI-0764 | apps/landingpage/src/components/ReferenceLanding.tsx:315 | onClick | ReferenceLanding | `{onChat}` |
| UI-0765 | apps/landingpage/src/components/Results.tsx:82 | onNext | Results | `{nextTestimonial}` |
| UI-0766 | apps/landingpage/src/components/Results.tsx:83 | onPrev | Results | `{prevTestimonial}` |
| UI-0767 | apps/landingpage/src/components/Services.tsx:38 | onClick | Services | `{onAgendar}` |
| UI-0768 | apps/landingpage/src/components/Specialties.tsx:78 | onClick | Specialties | `{() => setSelectedSpec(spec)}` |
| UI-0769 | apps/landingpage/src/components/Specialties.tsx:100 | onClick | Specialties | `{() => setSelectedSpec(null)}` |
| UI-0770 | apps/landingpage/src/components/Specialties.tsx:111 | onClick | Specialties | `{() => setSelectedSpec(null)}` |
| UI-0771 | apps/landingpage/src/components/Specialties.tsx:122 | onClick | Specialties | `{() => {                     setSelectedSpec(null);                     onAgendar();                   }}` |
| UI-0772 | apps/landingpage/src/components/Stats.tsx:160 | onClick | Stats | `{prevTestimonial}` |
| UI-0773 | apps/landingpage/src/components/Stats.tsx:166 | onClick | Stats | `{nextTestimonial}` |
| UI-0774 | apps/landingpage/src/components/TestimonialCard.tsx:85 | onClick | TestimonialCard | `{onPrev}` |
| UI-0775 | apps/landingpage/src/components/TestimonialCard.tsx:91 | onClick | TestimonialCard | `{onNext}` |
| UI-0776 | apps/portal-app/src/App.tsx:45 | onClick | HomeScreen | `{() => navigate("/agenda")}` |
| UI-0777 | apps/portal-app/src/App.tsx:51 | onClick | HomeScreen | `{() => navigate("/familia")}` |
| UI-0778 | apps/portal-app/src/App.tsx:62 | onClick | HomeScreen | `{() => navigate("/agenda")}` |
| UI-0779 | apps/portal-app/src/App.tsx:73 | onClick | HomeScreen | `{() => navigate("/conteudos")}` |
| UI-0780 | apps/portal-app/src/App.tsx:84 | onClick | HomeScreen | `{() => navigate("/financeiro")}` |
| UI-0781 | apps/portal-app/src/App.tsx:95 | onClick | HomeScreen | `{() => navigate("/familia")}` |
| UI-0782 | apps/portal-app/src/App.tsx:149 | onClick | AgendaScreen | `{() => setConfirmed(true)}` |
| UI-0783 | apps/portal-app/src/App.tsx:348 | onClick | App | `{() => navigate(item.path)}` |

## Chamadas de API

| Arquivo:linha | Expressão | Destino | Função |
|---|---|---|---|
| apps/frontend/src/components/chat/chat-floating-dock.tsx:129 | api.get | `"/auth/me"` | ChatFloatingDock |
| apps/frontend/src/components/chat/chat-floating-dock.tsx:198 | api.get | `"/chat/contatos"` | res |
| apps/frontend/src/components/chat/chat-floating-dock.tsx:214 | api.get | ``/chat/mensagens/${contatoSelecionado.id}`` | res |
| apps/frontend/src/components/chat/chat-floating-dock.tsx:299 | api.post | `"/chat/mensagens"` | res |
| apps/frontend/src/components/layout/app-header.tsx:78 | api.get | `"/auth/me"` | AppHeader |
| apps/frontend/src/components/layout/app-header.tsx:104 | api.post | `"/auth/logout"` | handleLogout |
| apps/frontend/src/components/legacy-payroll-links.tsx:7 | api.get | `'/financeiro'` | load |
| apps/frontend/src/components/legacy-payroll-links.tsx:8 | api.get | `'/usuarios'` | LegacyPayrollLinks |
| apps/frontend/src/components/legacy-payroll-links.tsx:10 | api.put | ``/financeiro/${row.id}`` | LegacyPayrollLinks |
| apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:83 | api.get | `"/pacientes"` | AgendamentoModal |
| apps/frontend/src/components/pages/agenda/agendamento-modal.tsx:84 | api.get | `"/salas"` | AgendamentoModal |
| apps/frontend/src/components/pages/agenda-page.tsx:62 | api.get | `"/profissionais"` | [profsRes, waitRes] |
| apps/frontend/src/components/pages/agenda-page.tsx:63 | api.get | `"/agenda/lista-espera"` | [profsRes, waitRes] |
| apps/frontend/src/components/pages/agenda-page.tsx:83 | api.get | `"/agenda"` | res |
| apps/frontend/src/components/pages/agenda-page.tsx:143 | api.post | `"/agenda"` | handleCreateAgendamento |
| apps/frontend/src/components/pages/agenda-page.tsx:171 | api.patch | ``/agenda/${id}/status`` | handleStatusChange |
| apps/frontend/src/components/pages/agenda-page.tsx:184 | api.patch | ``/agenda/${checkoutSlot.id}/status`` | handleConfirmPendente |
| apps/frontend/src/components/pages/agenda-page.tsx:215 | api.post | `"/financeiro"` | handleConfirmPago |
| apps/frontend/src/components/pages/agenda-page.tsx:218 | api.patch | ``/agenda/${checkoutSlot.id}/status`` | handleConfirmPago |
| apps/frontend/src/components/pages/arquivos-page.tsx:47 | api.get | `"/arquivos"` | [resArquivos, resPacientes] |
| apps/frontend/src/components/pages/arquivos-page.tsx:48 | api.get | `"/pacientes"` | [resArquivos, resPacientes] |
| apps/frontend/src/components/pages/arquivos-page.tsx:101 | api.post | `"/arquivos/upload"` | handleUploadSubmit |
| apps/frontend/src/components/pages/arquivos-page.tsx:129 | api.delete | ``/arquivos/${id}`` | handleDelete |
| apps/frontend/src/components/pages/colaboradores-page.tsx:68 | api.get | `"/usuarios"` | res |
| apps/frontend/src/components/pages/colaboradores-page.tsx:108 | api.post | `"/usuarios"` | handleCreate |
| apps/frontend/src/components/pages/colaboradores-page.tsx:152 | api.put | ``/usuarios/${selectedColab.id}`` | handleEdit |
| apps/frontend/src/components/pages/colaboradores-page.tsx:156 | api.put | ``/usuarios/${selectedColab.id}/senha`` | handleEdit |
| apps/frontend/src/components/pages/colaboradores-page.tsx:173 | api.delete | ``/usuarios/${colab.id}`` | toggleStatus |
| apps/frontend/src/components/pages/colaboradores-page.tsx:176 | api.put | ``/usuarios/${colab.id}`` | toggleStatus |
| apps/frontend/src/components/pages/comunicacao-page.tsx:85 | api.get | `"/comunicacao/whatsapp/fila"` | res |
| apps/frontend/src/components/pages/comunicacao-page.tsx:105 | api.get | `"/comunicacao/chatbot/leads"` | res |
| apps/frontend/src/components/pages/comunicacao-page.tsx:118 | api.get | `"/comunicacao/chatbot/passos"` | res |
| apps/frontend/src/components/pages/comunicacao-page.tsx:144 | api.post | `"/comunicacao/whatsapp"` | handleSendMessage |
| apps/frontend/src/components/pages/comunicacao-page.tsx:146 | api.post | `"/comunicacao/email"` | handleSendMessage |
| apps/frontend/src/components/pages/comunicacao-page.tsx:164 | api.post | `"/comunicacao/chatbot/passos"` | handleCreateOrUpdateStep |
| apps/frontend/src/components/pages/comunicacao-page.tsx:185 | api.delete | ``/comunicacao/chatbot/passos/${id}`` | handleDeleteStep |
| apps/frontend/src/components/pages/comunicacao-page.tsx:196 | api.post | `"/comunicacao/chatbot/leads"` | handleUpdateLeadStatus |
| apps/frontend/src/components/pages/comunicacao-page.tsx:211 | api.delete | ``/comunicacao/chatbot/leads/${id}`` | handleDeleteLead |
| apps/frontend/src/components/pages/comunicacao-page.tsx:238 | api.post | `"/comunicacao/chatbot/interagir"` | res |
| apps/frontend/src/components/pages/contratos-page.tsx:62 | api.get | `"/contratos/modelos"` | res |
| apps/frontend/src/components/pages/contratos-page.tsx:74 | api.get | `"/pacientes"` | res |
| apps/frontend/src/components/pages/contratos-page.tsx:133 | api.post | `"/contratos"` | handleSendToPaciente |
| apps/frontend/src/components/pages/contratos-page.tsx:169 | api.put | ``/contratos/modelos/${editingTemplate.id}`` | res |
| apps/frontend/src/components/pages/contratos-page.tsx:173 | api.post | `"/contratos/modelos"` | res |
| apps/frontend/src/components/pages/contratos-page.tsx:181 | api.post | ``/contratos/modelos/${savedModel.id}/upload`` | handleSaveTemplate |
| apps/frontend/src/components/pages/contratos-page.tsx:201 | api.delete | ``/contratos/modelos/${id}`` | handleDeleteTemplate |
| apps/frontend/src/components/pages/dashboard-page.tsx:265 | api.get | `"/dashboard"` | [dashRes, hojeRes, alertasRes, finRes] |
| apps/frontend/src/components/pages/dashboard-page.tsx:266 | api.get | `"/dashboard/hoje"` | [dashRes, hojeRes, alertasRes, finRes] |
| apps/frontend/src/components/pages/dashboard-page.tsx:267 | api.get | `"/dashboard/alertas"` | [dashRes, hojeRes, alertasRes, finRes] |
| apps/frontend/src/components/pages/dashboard-page.tsx:268 | api.get | `"/dashboard/financeiro"` | [dashRes, hojeRes, alertasRes, finRes] |
| apps/frontend/src/components/pages/escolar-page.tsx:56 | api.get | `"/escolar"` | [resEscolar, resPacientes] |
| apps/frontend/src/components/pages/escolar-page.tsx:57 | api.get | `"/pacientes"` | [resEscolar, resPacientes] |
| apps/frontend/src/components/pages/escolar-page.tsx:91 | api.post | `"/escolar/contatos"` | res |
| apps/frontend/src/components/pages/escolar-page.tsx:125 | api.delete | ``/escolar/contatos/${id}`` | handleDeleteContato |
| apps/frontend/src/components/pages/escolar-page.tsx:141 | api.post | `"/escolar/reunioes"` | res |
| apps/frontend/src/components/pages/escolar-page.tsx:174 | api.delete | ``/escolar/reunioes/${reuniaoId}`` | handleDeleteReuniao |
| apps/frontend/src/components/pages/financeiro-page.tsx:126 | api.get | `"/financeiro"` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:153 | api.get | `"/usuarios"` | [resUsers, resProfs] |
| apps/frontend/src/components/pages/financeiro-page.tsx:154 | api.get | `"/profissionais"` | [resUsers, resProfs] |
| apps/frontend/src/components/pages/financeiro-page.tsx:190 | api.get | `"/financeiro/caixa/status"` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:199 | api.get | `"/financeiro/caixa/historico"` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:209 | api.get | ``/financeiro/repasses/${mesReferencia.replace("/", "-")}`` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:220 | api.get | ``/financeiro/adiantamentos?refMes=${mesReferencia}`` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:242 | api.get | `"/financeiro/previsao-dre"` | res |
| apps/frontend/src/components/pages/financeiro-page.tsx:279 | api.post | `"/financeiro"` | handleCreateLancamento |
| apps/frontend/src/components/pages/financeiro-page.tsx:293 | api.post | `"/financeiro"` | handleCreateLancamento |
| apps/frontend/src/components/pages/financeiro-page.tsx:318 | api.put | ``/financeiro/${id}`` | handlePagar |
| apps/frontend/src/components/pages/financeiro-page.tsx:334 | api.post | `"/financeiro/caixa/abrir"` | handleAbrirCaixa |
| apps/frontend/src/components/pages/financeiro-page.tsx:350 | api.post | `"/financeiro/caixa/fechar"` | handleFecharCaixa |
| apps/frontend/src/components/pages/financeiro-page.tsx:367 | api.post | ``/financeiro/caixa/aprovar/${id}`` | handleAprovarCaixa |
| apps/frontend/src/components/pages/financeiro-page.tsx:380 | api.post | `"/financeiro/repasses/lancar"` | handleLancarRepasse |
| apps/frontend/src/components/pages/financeiro-page.tsx:400 | api.post | `"/financeiro/adiantamentos"` | handleAddAdvance |
| apps/frontend/src/components/pages/financeiro-page.tsx:417 | api.delete | ``/financeiro/adiantamentos/${id}`` | handleDeleteAdvance |
| apps/frontend/src/components/pages/financeiro-page.tsx:580 | api.post | `"/financeiro"` | handleLaunchPayroll |
| apps/frontend/src/components/pages/financeiro-page.tsx:1085 | api.get | ``/financeiro/adiantamentos?refMes=${mesReferencia}`` | res |
| apps/frontend/src/components/pages/ia-page.tsx:58 | api.get | `"/pacientes"` | IaPage |
| apps/frontend/src/components/pages/ia-page.tsx:80 | api.post | `"/ia/resumir-notas"` | res |
| apps/frontend/src/components/pages/ia-page.tsx:88 | api.post | ``/ia/plano-terapeutico/${pacienteId}`` | res |
| apps/frontend/src/components/pages/ia-page.tsx:96 | api.post | ``/ia/gerar-laudo/${pacienteId}`` | res |
| apps/frontend/src/components/pages/lista-espera-page.tsx:30 | api.get | `"/agenda/lista-espera"` | {data} |
| apps/frontend/src/components/pages/lista-espera-page.tsx:40 | api.post | `"/agenda/lista-espera"` | {data} |
| apps/frontend/src/components/pages/lista-espera-page.tsx:45 | api.delete | ``/agenda/lista-espera/${id}`` | handleRemove |
| apps/frontend/src/components/pages/login-page.tsx:37 | api.post | `"/auth/login"` | res |
| apps/frontend/src/components/pages/pacientes/paciente-create-modal.tsx:164 | fetch | ``https://viacep.com.br/ws/${cleanedCep}/json/`` | response |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:61 | api.get | ``/contratos/paciente/${selectedPaciente.id}`` | res |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:80 | api.post | `"/contratos"` | res |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:96 | api.post | ``/contratos/${createdContrato.id}/upload`` | handleCreateContrato |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:122 | api.put | ``/contratos/${signingContratoId}/assinar`` | submitSignature |
| apps/frontend/src/components/pages/pacientes/paciente-details-drawer.tsx:137 | api.delete | ``/contratos/${id}`` | handleDeleteContrato |
| apps/frontend/src/components/pages/pacientes-page.tsx:32 | api.get | `"/pacientes"` | res |
| apps/frontend/src/components/pages/pacientes-page.tsx:63 | api.post | `"/pacientes"` | handleCreatePaciente |
| apps/frontend/src/components/pages/perfil-page.tsx:37 | api.get | `"/auth/me"` | res |
| apps/frontend/src/components/pages/perfil-page.tsx:52 | api.get | `"/financeiro/meus-contracheques"` | res |
| apps/frontend/src/components/pages/perfil-page.tsx:80 | api.put | ``/usuarios/${user.id}`` | handleUpdateProfile |
| apps/frontend/src/components/pages/perfil-page.tsx:120 | api.put | ``/usuarios/${user.id}/senha`` | handleChangePassword |
| apps/frontend/src/components/pages/ponto-page.tsx:136 | api.get | `"/ponto/me"` | res |
| apps/frontend/src/components/pages/ponto-page.tsx:147 | api.get | `"/ponto/admin/solicitacoes"` | [resRequests, resHolidays, resUsers] |
| apps/frontend/src/components/pages/ponto-page.tsx:148 | api.get | `"/ponto/admin/feriados"` | [resRequests, resHolidays, resUsers] |
| apps/frontend/src/components/pages/ponto-page.tsx:149 | api.get | `"/usuarios"` | [resRequests, resHolidays, resUsers] |
| apps/frontend/src/components/pages/ponto-page.tsx:169 | api.get | ``/ponto/admin/todos?inicio=${historyStart}&fim=${historyEnd}`` | res |
| apps/frontend/src/components/pages/ponto-page.tsx:237 | api.post | `"/ponto/bater"` | res |
| apps/frontend/src/components/pages/ponto-page.tsx:268 | api.post | `"/ponto/solicitar-ajuste"` | handleSolicitarAjuste |
| apps/frontend/src/components/pages/ponto-page.tsx:283 | api.post | ``/ponto/admin/avaliar-ajuste/${id}`` | handleAvaliarSolicitacao |
| apps/frontend/src/components/pages/ponto-page.tsx:299 | api.put | ``/ponto/admin/usuario/${selectedEmp.id}/horarios`` | handleSaveSchedule |
| apps/frontend/src/components/pages/ponto-page.tsx:319 | api.post | `"/ponto/admin/feriados"` | handleCreateHoliday |
| apps/frontend/src/components/pages/ponto-page.tsx:335 | api.delete | ``/ponto/admin/feriados/${id}`` | handleDeleteHoliday |
| apps/frontend/src/components/pages/ponto-page.tsx:381 | api.post | `"/ponto/admin/lancar-transporte"` | res |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:102 | api.get | ``/pacientes/${pId}`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:103 | api.get | ``/pacientes/${pId}/agendamentos`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:104 | api.get | ``/prontuarios/paciente/${pId}`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:105 | api.get | ``/pacientes/${pId}/financeiro`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:106 | api.get | ``/exercicios/paciente/${pId}`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:107 | api.get | ``/arquivos/paciente/${pId}`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:108 | api.get | ``/plano-terapeutico/paciente/${pId}`` | [pacRes, agRes, evoRes, finRes, exRes, arqRes, ptsRes] |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:127 | api.post | `"/auth/logout"` | handleLogout |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:147 | api.get | `"/profissionais"` | res |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:171 | api.post | `"/agenda"` | handleScheduleSubmit |
| apps/frontend/src/components/pages/portal-dashboard-page.tsx:186 | api.put | ``/exercicios/${ex.id}`` | handleCompleteExercise |
| apps/frontend/src/components/pages/portal-login-page.tsx:29 | api.post | `"/auth/login-responsavel"` | res |
| apps/frontend/src/components/pages/profissionais/profissional-modal.tsx:89 | fetch | ``https://viacep.com.br/ws/${cleanCep}/json/`` | response |
| apps/frontend/src/components/pages/profissionais-page.tsx:48 | api.get | `"/profissionais"` | res |
| apps/frontend/src/components/pages/profissionais-page.tsx:151 | api.post | `"/profissionais"` | handleCreateProf |
| apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:92 | api.post | `"/exercicios"` | response |
| apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:109 | api.delete | ``/exercicios/${id}`` | handleDeleteRecurso |
| apps/frontend/src/components/pages/prontuarios/tab-atividades.tsx:129 | api.post | `"/arquivos/upload"` | response |
| apps/frontend/src/components/pages/prontuarios/tab-avaliacoes.tsx:51 | api.post | `"/avaliacoes"` | response |
| apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:136 | api.post | `"/prontuarios"` | response |
| apps/frontend/src/components/pages/prontuarios/tab-evolucoes.tsx:199 | api.post | ``/ia/resumir-sessao/${prId}`` | res |
| apps/frontend/src/components/pages/prontuarios/tab-frequencia.tsx:33 | api.put | ``/frequencia/${selectedFreq.id}`` | handleUpdateFrequencia |
| apps/frontend/src/components/pages/prontuarios-page.tsx:82 | api.get | `"/pacientes"` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:86 | api.get | ``/pacientes/${encodeURIComponent(linkedId)}`` | linked |
| apps/frontend/src/components/pages/prontuarios-page.tsx:120 | api.get | ``/prontuarios/paciente/${pacId}`` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:135 | api.get | ``/plano-terapeutico/paciente/${pacId}`` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:143 | api.get | ``/avaliacoes/paciente/${pacId}`` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:151 | api.get | ``/frequencia/paciente/${pacId}`` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:159 | api.get | ``/exercicios/paciente/${pacId}`` | res |
| apps/frontend/src/components/pages/prontuarios-page.tsx:180 | api.post | `"/plano-terapeutico"` | created |
| apps/frontend/src/components/pages/prontuarios-page.tsx:185 | api.post | ``/plano-terapeutico/${planoId}/metas`` | response |
| apps/frontend/src/components/pages/prontuarios-page.tsx:194 | api.patch | ``/plano-terapeutico/metas/${metaId}/progresso`` | response |
| apps/frontend/src/components/pages/relatorios-page.tsx:69 | api.get | ``/relatorios/${endpoint}`` | { data } |
| apps/frontend/src/components/pages/salas-page.tsx:38 | api.get | `"/salas"` | [salasRes, profsRes] |
| apps/frontend/src/components/pages/salas-page.tsx:39 | api.get | `"/profissionais"` | [salasRes, profsRes] |
| apps/frontend/src/components/pages/salas-page.tsx:60 | api.post | `"/salas"` | handleCreateSala |
| apps/frontend/src/components/pages/salas-page.tsx:83 | api.delete | ``/salas/${id}`` | handleDeleteSala |
| apps/frontend/src/components/pages/salas-page.tsx:109 | api.put | ``/salas/${selectedSala.id}/alocacoes/${data.id}`` | handleSaveAssignment |
| apps/frontend/src/components/pages/salas-page.tsx:118 | api.post | ``/salas/${selectedSala.id}/alocacoes`` | handleSaveAssignment |
| apps/frontend/src/components/pages/salas-page.tsx:131 | api.get | `"/salas"` | res |
| apps/frontend/src/components/pages/salas-page.tsx:148 | api.delete | ``/salas/${selectedSala.id}/alocacoes/${assignmentId}`` | handleDeleteAssignment |
| apps/frontend/src/components/pages/salas-page.tsx:152 | api.get | `"/salas"` | res |
| apps/frontend/src/components/pages/salas-page.tsx:169 | api.put | ``/salas/${selectedSala.id}/alocacoes/${replacingAssignment.id}`` | handleReplaceDoctor |
| apps/frontend/src/components/pages/salas-page.tsx:176 | api.get | `"/salas"` | res |
| apps/frontend/src/components/payment-code.tsx:7 | api.get | ``/financeiro/${id}/pix`` | PaymentCode |
| apps/frontend/src/components/payment-settings.tsx:9 | api.get | `'/comunicacao/integracoes/status'` | loadStatus |
| apps/frontend/src/components/payment-settings.tsx:10 | api.get | `'/auth/me'` | PaymentSettings |
| apps/frontend/src/components/payment-settings.tsx:10 | api.get | `'/financeiro/configuracao-pagamentos'` | PaymentSettings |
| apps/frontend/src/components/payment-settings.tsx:11 | api.get | `'/comunicacao/integracoes/qr'` | PaymentSettings |
| apps/frontend/src/components/payment-settings.tsx:13 | api.put | `'/financeiro/configuracao-pagamentos'` | PaymentSettings |
| apps/frontend/src/components/payment-settings.tsx:13 | api.post | `'/comunicacao/integracoes/verificar-email'` | PaymentSettings |
| apps/frontend/src/components/portal/screens/portal-agenda-screen.tsx:57 | api.patch | ``/agenda/${agId}/status`` | handleConfirmAttendance |
| apps/frontend/src/lib/offline-sync.ts:48 | api.post | `"/prontuarios"` | syncOfflineProntuarios |
| apps/frontend/src/lib/private-download.ts:3 | api.get | `endpoint` | response |
| apps/landingpage/src/app/page.tsx:79 | fetch | ``${apiBase}/comunicacao/triagem`` | response |
| apps/landingpage/src/components/ChatbotWidget.tsx:49 | fetch | ``${apiBase}/comunicacao/chatbot/interagir`` | response |
| apps/landingpage/src/components/ChatbotWidget.tsx:79 | fetch | ``${apiBase}/comunicacao/chatbot/interagir`` | response |
