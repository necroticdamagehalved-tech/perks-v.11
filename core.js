// ===== PERKS IMPORT (FIX) =====
import { PERKS } from './data/perks.js';

export const state = {
  creationBonus: null,
  name: '',
  level: 1,
  age: '',
  gender: '',
  background: '',
  raceId: '',
  subsetId: '',
  special: { STR:5, PER:5, END:5, CHA:5, INT:5, AGI:5, LCK:5 },
  specialPool: 5,
  perks: []
};

export const RACES = { /* UNCHANGED — KEEP YOUR FULL DATA HERE */ };


/* =========================
   TABS
========================= */

export function initTabs(){
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panels.forEach(p => p.classList.toggle('active', p.id === target));
    });
  });
}

export function initBuildSubTabs(){
  const subTabs = document.querySelectorAll('.subtab');

  const subPanels = {
    identity: document.getElementById('build-identity'),
    race: document.getElementById('build-race'),
    special: document.getElementById('build-special'),
    skills: document.getElementById('build-skills'),
    perks: document.getElementById('build-perks')
  };

  subTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.subtab;

      subTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      Object.keys(subPanels).forEach(k => {
        subPanels[k].classList.toggle('active', k === target);
      });
    });
  });
}


/* =========================
   STATE
========================= */

export function initState(){
  const nameI = document.getElementById('nameInput');
  const levelI = document.getElementById('levelInput');
  const ageI = document.getElementById('ageInput');
  const genderI = document.getElementById('genderInput');
  const bgI = document.getElementById('bgInput');

  nameI.addEventListener('input', e => { state.name = e.target.value; renderAll(); });
  levelI.addEventListener('input', e => { state.level = Math.max(1, parseInt(e.target.value) || 1); renderAll(); });
  ageI.addEventListener('input', e => { state.age = e.target.value; renderAll(); });
  genderI.addEventListener('input', e => { state.gender = e.target.value; renderAll(); });
  bgI.addEventListener('input', e => { state.background = e.target.value; renderAll(); });

  renderAll();
}


/* =========================
   RENDER PIPELINE
========================= */

function renderAll(){
  renderSkills();
  renderPerks();
  renderSheet();

  if(document.getElementById('raceName')){
    renderRacePanel();
  }
}


/* =========================
   PERKS (FIXED)
========================= */

function renderPerks(){

  const wrap = document.getElementById('perksList');
  if(!wrap) return;

  wrap.innerHTML = '';

  // ✅ Use imported PERKS (not window)
  const list = PERKS || [];

  list.forEach(p => {

    const card = document.createElement('div');
    card.className = 'perk-card';

    card.innerHTML = `
      <strong>${p.name}</strong>
      <div class="muted">${p.category}</div>
      <div>${p.desc}</div>
    `;

    wrap.appendChild(card);
  });
}


/* =========================
   EVERYTHING ELSE
========================= */

/*
Leave the rest of your file
(SPECIAL, SKILLS, RACES, ETC)
exactly as-is below this point.
*/

