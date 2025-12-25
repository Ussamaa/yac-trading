import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Trading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <h1>Trading</h1>
      </main>
      <Footer />
    </div>
  );
}
