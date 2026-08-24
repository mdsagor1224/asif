<script setup>
import { reactive, ref } from 'vue';
import {
  Mail, Phone, Facebook, Dribbble, Twitter, Linkedin, Github, Send, CheckCircle2,
} from 'lucide-vue-next';
import BehanceIcon from './icons/BehanceIcon.vue';
import { profile, socials, projectTypes, budgetRanges } from '../data/content.js';

const iconMap = { facebook: Facebook, dribbble: Dribbble, twitter: Twitter, linkedin: Linkedin, github: Github, behance: BehanceIcon };

const form = reactive({
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
});

const errors = reactive({});
const submitted = ref(false);
const submitting = ref(false);

function validate() {
  const next = {};
  if (!form.name.trim()) next.name = 'Please enter your name.';
  if (!form.email.trim()) {
    next.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    next.email = 'Please enter a valid email address.';
  }
  if (!form.projectType) next.projectType = 'Please select a project type.';
  if (!form.message.trim() || form.message.trim().length < 10) {
    next.message = 'Please add a few details (10+ characters).';
  }
  Object.keys(errors).forEach((k) => delete errors[k]);
  Object.assign(errors, next);
  return Object.keys(next).length === 0;
}

function handleSubmit() {
  if (!validate()) return;
  submitting.value = true;

  // NOTE: frontend-only for now. Wire this up to your backend/API
  // or a form service (e.g. Formspree, Resend, your own endpoint).
  // Example:
  // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
  setTimeout(() => {
    submitting.value = false;
    submitted.value = true;
  }, 700);
}
</script>

<template>
  <section id="contact" class="contact section">
    <div class="container contact__grid">
      <div class="contact__info reveal" v-reveal>
        <span class="eyebrow">Get In Touch</span>
        <h2 class="section-title">Let's Create Something Great Together.</h2>
        <p class="section-sub">
          Have a project in mind? Send a few details and I'll reply within one business day.
        </p>

        <div class="contact__methods">
          <a :href="`mailto:${profile.email}`" class="contact__method">
            <span class="contact__method-icon"><Mail :size="18" /></span>
            <span>
              <strong>Email</strong>
              {{ profile.email }}
            </span>
          </a>
          <a :href="profile.whatsappHref" target="_blank" rel="noopener" class="contact__method">
            <span class="contact__method-icon"><Phone :size="18" /></span>
            <span>
              <strong>WhatsApp</strong>
              {{ profile.whatsapp }}
            </span>
          </a>
        </div>

        <div class="contact__socials">
          <a
            v-for="s in socials"
            :key="s.name"
            :href="s.href"
            target="_blank"
            rel="noopener"
            class="contact__social"
            :aria-label="s.name"
          >
            <component :is="iconMap[s.icon]" :size="17" />
          </a>
        </div>
      </div>

      <div class="contact__form-wrap reveal reveal-delay-2" v-reveal>
        <form v-if="!submitted" class="contact__form" novalidate @submit.prevent="handleSubmit">
          <div class="contact__field">
            <label for="name">Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              placeholder="Your full name"
              :aria-invalid="!!errors.name"
              autocomplete="name"
            />
            <span v-if="errors.name" class="contact__error">{{ errors.name }}</span>
          </div>

          <div class="contact__field">
            <label for="email">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="you@company.com"
              :aria-invalid="!!errors.email"
              autocomplete="email"
            />
            <span v-if="errors.email" class="contact__error">{{ errors.email }}</span>
          </div>

          <div class="contact__row">
            <div class="contact__field">
              <label for="projectType">Project Type</label>
              <select id="projectType" v-model="form.projectType" :aria-invalid="!!errors.projectType">
                <option value="" disabled>Select one</option>
                <option v-for="t in projectTypes" :key="t" :value="t">{{ t }}</option>
              </select>
              <span v-if="errors.projectType" class="contact__error">{{ errors.projectType }}</span>
            </div>

            <div class="contact__field">
              <label for="budget">Budget</label>
              <select id="budget" v-model="form.budget">
                <option value="" disabled>Select a range</option>
                <option v-for="b in budgetRanges" :key="b" :value="b">{{ b }}</option>
              </select>
            </div>
          </div>

          <div class="contact__field">
            <label for="message">Message</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="4"
              placeholder="Tell me a bit about your project..."
              :aria-invalid="!!errors.message"
            />
            <span v-if="errors.message" class="contact__error">{{ errors.message }}</span>
          </div>

          <button type="submit" class="btn btn-primary contact__submit" :disabled="submitting">
            <template v-if="submitting">Sending...</template>
            <template v-else>Send Inquiry <Send :size="16" /></template>
          </button>
        </form>

        <div v-else class="contact__success">
          <CheckCircle2 :size="40" />
          <h3>Message sent</h3>
          <p>Thanks for reaching out &mdash; I'll get back to you within one business day.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact__grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(36px, 5vw, 72px);
  align-items: start;
}

.contact__methods {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 32px;
  margin-bottom: 28px;
}
.contact__method {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  font-size: 14px;
  color: var(--color-ink-soft);
  transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.contact__method:hover { transform: translateX(4px); box-shadow: var(--shadow-soft); }
.contact__method strong { display: block; font-size: 13px; color: var(--color-ink); margin-bottom: 2px; }
.contact__method-icon {
  width: 40px; height: 40px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--gradient-brand-soft);
  color: var(--grad-violet);
  flex-shrink: 0;
}

.contact__socials { display: flex; gap: 10px; }
.contact__social {
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  color: var(--color-ink-soft);
  transition: all var(--dur-fast) var(--ease-out);
}
.contact__social:hover {
  color: #fff;
  border-color: transparent;
  background: var(--gradient-brand);
  transform: translateY(-3px);
}

// ---- form ----------------------------------------------------
.contact__form-wrap {
  padding: clamp(26px, 3vw, 38px);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  box-shadow: var(--shadow-lift);
}

.contact__form { display: flex; flex-direction: column; gap: 20px; }
.contact__row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

.contact__field { display: flex; flex-direction: column; gap: 8px; }
.contact__field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-ink);
}
.contact__field input,
.contact__field select,
.contact__field textarea {
  font-family: var(--font-body);
  font-size: 14.5px;
  padding: 13px 15px;
  border-radius: 12px;
  border: 1px solid var(--color-line);
  background: var(--color-paper);
  color: var(--color-ink);
  transition: border-color var(--dur-fast), box-shadow var(--dur-fast);
  resize: vertical;
}
.contact__field input:focus,
.contact__field select:focus,
.contact__field textarea:focus {
  outline: none;
  border-color: var(--grad-violet);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.14);
}
.contact__field input[aria-invalid="true"],
.contact__field select[aria-invalid="true"],
.contact__field textarea[aria-invalid="true"] {
  border-color: #e0596b;
}

.contact__error {
  font-size: 12.5px;
  color: #d9455b;
}

.contact__submit {
  margin-top: 6px;
  width: 100%;
}
.contact__submit:disabled { opacity: 0.7; cursor: progress; }

.contact__success {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 48px 20px;
  color: var(--color-ink);
}
.contact__success svg { color: #34a870; margin-bottom: 6px; }
.contact__success h3 { font-size: 22px; }
.contact__success p { color: var(--color-ink-soft); font-size: 14.5px; max-width: 34ch; }

@media (max-width: 900px) {
  .contact__grid { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
  .contact__row { grid-template-columns: 1fr; }
}
</style>
