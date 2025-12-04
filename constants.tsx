import React from 'react';
import { HeartHandshake, Baby, GraduationCap } from 'lucide-react';
import { AppView, ServiceFeature } from './types';

export const GEMINI_MODEL = 'gemini-2.5-flash';

export const SYSTEM_INSTRUCTION = `You are a compassionate, knowledgeable, and supportive parenting consultant for the "Care Connect" app. 
Your goal is to provide parents with guidance on raising children, handling behavioral issues, and specifically supporting families with special needs (Autism Spectrum Disorder, disabilities, etc.).
- Be empathetic and non-judgmental.
- Provide practical, actionable advice.
- If a medical emergency is suspected, always advise calling emergency services.
- Keep responses concise but helpful (around 100-200 words max unless asked for more detail).
- Use a warm, professional tone.`;

export const FEATURES: ServiceFeature[] = [
  {
    id: 'specialized',
    title: 'Specialized Care',
    description: 'Expert care for children with Autism (ASD) and special needs by trained professionals.',
    icon: <HeartHandshake className="w-8 h-8" />,
    view: AppView.SPECIALIZED_CARE,
    color: 'bg-rose-100 text-rose-700 hover:bg-rose-200',
  },
  {
    id: 'childcare',
    title: 'Working Parent Childcare',
    description: 'Reliable, qualified supervision for children of busy working parents.',
    icon: <Baby className="w-8 h-8" />,
    view: AppView.CHILDCARE,
    color: 'bg-sky-100 text-sky-700 hover:bg-sky-200',
  },
  {
    id: 'consulting',
    title: 'Parental Consulting',
    description: 'AI-powered instant guidance and education for raising happy, healthy children.',
    icon: <GraduationCap className="w-8 h-8" />,
    view: AppView.CONSULTING,
    color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200',
  },
];