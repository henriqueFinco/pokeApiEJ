import Layout from '../../components/Layout/Layout';
import NewsCarousel from '../../components/NewsCarousel/NewsCarousel';

function Home() {
  return (
    <Layout>
      <img
        src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png"
        alt="PokeAPI Logo"
        style={{ width: '200px' }}
      />
      <NewsCarousel />
    </Layout>
  );
}

export default Home;