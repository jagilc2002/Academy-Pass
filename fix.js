const fs = require('fs');
let lines = fs.readFileSync('index.html', 'utf8').split('\n');

const replacements = {
  19: '<span class=\"logo-icon\">🎓</span>',
  60: '<span class=\"brand-icon\">🎓</span>',
  80: '<span class=\"trust-icon\">🏛️</span>',
  85: '<span class=\"trust-icon\">🌍</span>',
  90: '<span class=\"trust-icon\">🏆</span>',
  117: '<span class=\"proof-stars\">★★★★★</span>',
  154: '<a href=\"#precios\" class=\"countdown-cta\">Entrar al ACADEMY PASS &rarr;</a>',
  159: '<img src=\"hero-mockup.png\" alt=\"Plataforma Academy Pass — Dashboard de becas internacionales\" class=\"hero-mockup-img\" />',
  163: '<span class=\"float-icon\">✅</span>',
  171: '<span class=\"float-icon\">🌍</span>',
  179: '<div class=\"rating-stars\">★★★★★</div>',
  332: '<div class=\"bridge-icon\">🎓</div>',
  349: '<div class=\"sol-icon\">🗺️</div>',
  356: '<div class=\"sol-icon\">💡</div>',
  363: '<div class=\"sol-icon\">🔥</div>',
  396: '<div class=\"pilar-icon\">🧭</div>',
  409: '<div class=\"pilar-icon\">💎</div>',
  422: '<div class=\"pilar-icon\">🗺️</div>',
  435: '<div class=\"pilar-icon\">🚀</div>',
  468: '<span class=\"op-flag\">🇩🇪</span>',
  475: '<span class=\"detail-icon\">📅</span>',
  479: '<span class=\"detail-icon\">🎓</span>',
  483: '<span class=\"detail-icon\">💰</span>',
  492: '<span class=\"op-flag\">🇨🇦</span>',
  499: '<span class=\"detail-icon\">📅</span>',
  503: '<span class=\"detail-icon\">🎓</span>',
  507: '<span class=\"detail-icon\">💰</span>',
  516: '<span class=\"op-flag\">🇪🇸</span>',
  523: '<span class=\"detail-icon\">📅</span>',
  527: '<span class=\"detail-icon\">🎓</span>',
  531: '<span class=\"detail-icon\">💰</span>',
  540: '<span class=\"op-flag\">🇺🇸</span>',
  547: '<span class=\"detail-icon\">📅</span>',
  551: '<span class=\"detail-icon\">🎓</span>',
  555: '<span class=\"detail-icon\">💰</span>',
  589: '<span class=\"insight-icon\">📈</span>',
  593: '<span class=\"insight-icon\">🌍</span>',
  618: '<span class=\"chart-icon\">🤖</span>',
  632: '<span class=\"chart-icon\">🌍</span>',
  646: '<span class=\"chart-icon\">⚡</span>',
  660: '<span class=\"chart-icon\">🌱</span>',
  674: '<span class=\"chart-icon\">🏗️</span>',
  733: '<div class=\"com-icon\">📚</div>',
  740: '<div class=\"com-icon\">🤝</div>',
  747: '<div class=\"com-icon\">🎯</div>',
  767: '<div class=\"app-header\">🎓 Academy Pass</div>',
  819: '<span>🔥 12</span>',
  821: '<span>❤️ 5</span>',
  854: '<div class=\"gami-icon badge-bronze\">🌱</div>',
  866: '<div class=\"gami-icon badge-silver\">🔥</div>',
  878: '<div class=\"gami-icon badge-gold\">💎</div>',
  880: '<h3 class=\"gami-title\">Aplicante Élite</h3>',
  890: '<div class=\"gami-icon badge-diamond\">🏆</div>',
  915: '<span class=\"bento-icon\">📚</span>',
  930: '<span class=\"bento-icon\">📝</span>',
  944: '<span class=\"bento-icon\">🎓</span>',
  954: '<span class=\"bento-icon\">🕵️</span>',
  964: '<span class=\"bento-icon\">💎</span>',
  1017: '<div class=\"popular-label\">⚡ Más popular</div>',
  1071: '<span class=\"section-tag\">Casos de Éxito</span>',
  1093: '<div class=\"play-btn\">▶</div>',
  1102: '<span>Maestría en Data Science • TUM 🇩🇪</span>',
  1116: '<span>Ingeniería Renovable • Consorcio Erasmus 🇪🇺</span>',
  1129: '<span>MBA • University of Toronto 🇨🇦</span>',
  1154: '<span class=\"contact-icon\">💬</span>',
  1162: '<span class=\"contact-icon\">✉️</span>',
  1173: '<span class=\"guarantee-icon\">🛡️</span>',
  1178: '<span>🔒 Pago 100% Seguro cifrado por Stripe</span>',
  1266: '<span class=\"logo-icon\">🎓</span>'
};

for (const [lineNum, replacement] of Object.entries(replacements)) {
  const i = parseInt(lineNum) - 1;
  const indent = lines[i].match(/^\s*/)[0];
  lines[i] = indent + replacement;
}

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('anete a')) lines[i] = lines[i].replace(/anete a/, 'Únete a');
  if (lines[i].includes('x   Garantía de 14 días.')) lines[i] = lines[i].replace('x   Garantía de 14 días.', '🔒 Garantía de 14 días.');
  if (lines[i].includes('S </span>')) lines[i] = lines[i].replace(/S <\/span>/g, '✓</span>');
  if (lines[i].includes('S\"</span>')) lines[i] = lines[i].replace(/S\"<\/span>/g, '✕</span>');
  if (lines[i].includes('Empezar ahora   Es tu momento')) lines[i] = lines[i].replace('Empezar ahora   Es tu momento', 'Empezar ahora — Es tu momento');
  if (lines[i].includes('xR Quienes estén en la fase 2')) lines[i] = lines[i].replace('xR Quienes estén en la fase 2', '🚀 Quienes estén en la fase 2');
  if (lines[i].includes('antes de enviarla. x\"')) lines[i] = lines[i].replace('antes de enviarla. x\"', 'antes de enviarla. 🙏');
  if (lines[i].includes('GENTEEE!!! x')) lines[i] = lines[i].replace('GENTEEE!!! x', 'GENTEEE!!! 🎉');
  if (lines[i].includes('revisar mis ensayos! x!x!S')) lines[i] = lines[i].replace('revisar mis ensayos! x!x!S', 'revisar mis ensayos! 🇨🇦 🚀');
  if (lines[i].includes('SECCI 🌍2: PROBLEMA    SOLUCI 🌍')) lines[i] = lines[i].replace('SECCI 🌍2: PROBLEMA    SOLUCI 🌍', 'SECCIÓN 2: PROBLEMA — SOLUCIÓN');
  if (lines[i].includes('Academy Pass   Acceso Ilimitado')) lines[i] = lines[i].replace('Academy Pass   Acceso Ilimitado', 'Academy Pass — Acceso Ilimitado');
  // Check marks
  if (lines[i].includes('\ufffdS </span>')) lines[i] = lines[i].replace('\ufffdS </span>', '✓</span>');
}

fs.writeFileSync('index.html', lines.join('\n'), 'utf8');
console.log('Fixed emojis');
