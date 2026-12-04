(() => {
  const triggers = document.querySelectorAll('.revelation-price-open');
  if (!triggers.length || !('HTMLDialogElement' in window)) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'revelation-detail-dialog';
  dialog.setAttribute('aria-labelledby', 'revelation-detail-title');
  dialog.innerHTML = `
    <button class="revelation-detail-close" type="button" aria-label="Cerrar detalles">×</button>
    <div class="revelation-detail-image"><img alt="" decoding="async"></div>
    <div class="revelation-detail-copy">
      <span class="ey">Propuesta de decoración</span>
      <h2 id="revelation-detail-title"></h2>
      <p class="revelation-detail-description"></p>
      <div class="revelation-detail-price"><span>Precio de la decoración</span><strong></strong></div>
      <p class="revelation-detail-note">El precio corresponde solo a la decoración. Cañones, efectos especiales y transporte se presupuestan aparte. Disponibilidad y condiciones de montaje sujetas a fecha y localidad.</p>
      <a class="btn-gold revelation-detail-whatsapp" target="_blank" rel="noopener" data-track="whatsapp">Consultar esta propuesta por WhatsApp ↗</a>
    </div>`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const close = () => dialog.close();
  dialog.querySelector('.revelation-detail-close').addEventListener('click', close);
  dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
  dialog.addEventListener('close', () => { if (dialog.returnValue) { const el=document.getElementById(dialog.returnValue); el?.focus(); } });
  triggers.forEach((trigger, index) => {
    if (!trigger.id) trigger.id = `revelation-price-trigger-${index + 1}`;
    trigger.addEventListener('click', () => {
      dialog.returnValue = trigger.id;
      const d = trigger.dataset;
      dialog.querySelector('h2').textContent = d.title || '';
      dialog.querySelector('.revelation-detail-description').textContent = d.description || '';
      dialog.querySelector('.revelation-detail-price strong').textContent = d.price || '';
      image.src = d.image || '';
      image.alt = d.alt || d.title || '';
      const message = `Hola Jorge, me interesa la propuesta “${d.title}” para una revelación de sexo. Localidad: ${d.locality || ''}. ¿Podemos consultar disponibilidad, transporte y efectos?`;
      dialog.querySelector('.revelation-detail-whatsapp').href = `https://wa.me/34666213503?text=${encodeURIComponent(message)}`;
      if (!dialog.open) dialog.showModal();
    });
  });
})();
