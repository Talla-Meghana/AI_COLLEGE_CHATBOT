// Load FAQ Content
fetch('data/faq.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('faq-container');
    data.forEach(faq => {
      const item = document.createElement('div');
      item.classList.add('faq-item');
      item.innerHTML = `
        <div class="faq-question">${faq.question}</div>
        <div class="faq-answer">${faq.answer}</div>
      `;
      item.querySelector('.faq-question').addEventListener('click', () => {
        const answer = item.querySelector('.faq-answer');
        answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
      });
      container.appendChild(item);
    });
  });
