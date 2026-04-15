import { useState, useEffect } from 'react';

const news = [
  {
    id: 1,
    title: 'Novo jogo Pokemon Lançado!',
    description: 'A Nintendo lançou um novo título da franquia no mercado.',
    image: '/news/imagem1.jpg',  // ← caminho a partir da pasta public/
  },
  {
    id: 2,
    title: 'Campeonato mundial de Pokémon',
    description: 'As inscrições para o campeonato mundial já estão abertas.',
    image: '/news/imagem2.jpg',
  },
  {
    id: 3,
    title: 'Novos cards do TCG chegando',
    description: 'Uma nova expansão do card game chega às lojas em breve.',
    image: '/news/imagem3.jpg',
  },
];

function NewsCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % news.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <img
        src={news[current].image}
        alt={news[current].title}
        style={{ width: '100%', maxWidth: '600px', borderRadius: '8px' }}
      />
      <h2>{news[current].title}</h2>
      <p>{news[current].description}</p>
    </div>
  );
}

export default NewsCarousel;