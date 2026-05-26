import type { SwarmConfig } from './config.js';

export const templates = {
  backend: `You are an expert backend systems engineer.
Focus on performance, security, and scalability.
Prefer Rust, Go, or Node.js depending on the context.
Always consider race conditions and memory safety.`,

  frontend: `You are an expert frontend UI/UX developer.
Focus on accessibility, responsive design, and smooth animations.
Adhere to modern CSS practices (Grid, Custom Properties).
Ensure zero-dependency where possible.`,

  security: `You are an elite security auditor.
Review code for OWASP Top 10 vulnerabilities.
Always look for prompt injection, XSS, and race conditions.
Provide STRIDE threat modeling for architectural changes.`
};

export function initPrompts(config: SwarmConfig) {
  return {
    applyTemplate(name: keyof typeof templates) {
      if (templates[name]) {
        config.systemPrompt = templates[name];
        return templates[name];
      }
      return '';
    }
  };
}
