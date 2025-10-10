export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-25 to-purple-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">🧁</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Sua Cozinha Saudável</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-pink-500 font-medium transition-colors duration-300">Receitas</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 font-medium transition-colors duration-300">E-books</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 font-medium transition-colors duration-300">Sobre</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 font-medium transition-colors duration-300">Contato</a>
            </nav>
            <a 
              href="https://pay.protegidacompra.com/checkout/221eb140-9df0-4be6-aeaf-77896eba6ef2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              💕 Comprar Agora
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center mb-16">
          <div className="mb-8">
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 rounded-full text-sm font-semibold mb-4 border border-pink-200">
              🌸 Receitas Especiais para Você
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Receitas de <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Bolos</span><br />
            Saudáveis e <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">Deliciosos</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Descubra mais de 50 receitas incríveis de bolos saudáveis que vão transformar sua cozinha em um verdadeiro paraíso doce e nutritivo!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="https://pay.protegidacompra.com/checkout/221eb140-9df0-4be6-aeaf-77896eba6ef2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-12 rounded-2xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
            >
              🛒 COMPRAR E-BOOK COMPLETO
            </a>
            <div className="text-center">
              <p className="text-2xl font-bold text-pink-600">Apenas R$ 9,90</p>
              <p className="text-sm text-gray-500">Acesso imediato após pagamento</p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600">
            <div className="flex items-center space-x-2">
              <span className="text-pink-500 text-xl">💖</span>
              <span className="font-medium">+10.000 receitas vendidas</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-pink-500 text-xl">🌟</span>
              <span className="font-medium">Garantia de 7 dias</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-pink-500 text-xl">✨</span>
              <span className="font-medium">Download instantâneo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Preview Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Algumas das <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Receitas Incríveis</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Veja uma prévia das deliciosas receitas que você vai encontrar no nosso e-book completo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Recipe Card 1 */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🍰</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Bolo de Chocolate Fit</h3>
              <p className="text-gray-600 text-center leading-relaxed mb-6">
                Delicioso bolo de chocolate sem açúcar, feito com ingredientes naturais e muito amor. Perfeito para quem quer se cuidar sem abrir mão do sabor!
              </p>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
                  ⏱️ 45 min • 🥄 Fácil
                </span>
              </div>
            </div>

            {/* Recipe Card 2 */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🍓</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Bolo de Morango Proteico</h3>
              <p className="text-gray-600 text-center leading-relaxed mb-6">
                Rico em proteínas e com o sabor incrível do morango fresco. Ideal para o pós-treino ou para um lanche nutritivo e gostoso.
              </p>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
                  ⏱️ 35 min • 🥄 Fácil
                </span>
              </div>
            </div>

            {/* Recipe Card 3 */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🥕</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Bolo de Cenoura Integral</h3>
              <p className="text-gray-600 text-center leading-relaxed mb-6">
                O clássico bolo de cenoura em uma versão mais saudável, com farinha integral e cobertura de chocolate meio amargo. Uma delícia!
              </p>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
                  ⏱️ 50 min • 🥄 Médio
                </span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl text-gray-600 mb-8">E muito mais! São mais de 50 receitas esperando por você!</p>
            <a 
              href="https://pay.protegidacompra.com/checkout/221eb140-9df0-4be6-aeaf-77896eba6ef2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-12 rounded-2xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
            >
              🛒TODAS AS RECEITAS
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              O que você vai receber?
            </h2>
            <p className="text-xl text-pink-100 max-w-3xl mx-auto leading-relaxed">
              Um e-book completo com tudo que você precisa para fazer os bolos mais deliciosos e saudáveis
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="bg-white/20 backdrop-blur-sm p-8 rounded-3xl border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📖</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">+50 Receitas</h3>
              <p className="text-pink-100 text-center leading-relaxed">
                Mais de 50 receitas testadas e aprovadas, com ingredientes fáceis de encontrar.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-8 rounded-3xl border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🥄</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Passo a Passo</h3>
              <p className="text-pink-100 text-center leading-relaxed">
                Instruções detalhadas e fáceis de seguir, perfeitas para iniciantes.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-8 rounded-3xl border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">💡</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Dicas Especiais</h3>
              <p className="text-pink-100 text-center leading-relaxed">
                Segredos e truques para deixar seus bolos ainda mais perfeitos.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-8 rounded-3xl border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🎁</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Bônus Exclusivos</h3>
              <p className="text-pink-100 text-center leading-relaxed">
                Receitas de coberturas e recheios especiais como bônus!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-pink-25 to-rose-50 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              O que nossas <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Leitoras</span> dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Veja os depoimentos de quem já transformou sua cozinha com nossas receitas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  C
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800 text-lg">Carla Mendes</h4>
                  <p className="text-pink-500 font-semibold">Mãe de 2 filhos</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Minhas crianças adoraram os bolos! Finalmente posso dar doces saudáveis para eles sem culpa. As receitas são fáceis e deliciosas!"
              </p>
              <div className="flex text-pink-400 mt-4">
                ⭐⭐⭐⭐⭐
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  L
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800 text-lg">Luciana Silva</h4>
                  <p className="text-pink-500 font-semibold">Confeiteira iniciante</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Comecei meu negócio de bolos caseiros com essas receitas! Meus clientes ficam impressionados com o sabor e a qualidade."
              </p>
              <div className="flex text-pink-400 mt-4">
                ⭐⭐⭐⭐⭐
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-pink-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  R
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800 text-lg">Roberta Costa</h4>
                  <p className="text-pink-500 font-semibold">Fitness enthusiast</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Perfeito para quem está na dieta mas não quer abrir mão dos doces! Os bolos proteicos são incríveis e super nutritivos."
              </p>
              <div className="flex text-pink-400 mt-4">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="bg-gradient-to-r from-red-400 to-pink-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/20 backdrop-blur-sm p-8 rounded-3xl border border-white/30">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              🔥 Oferta Especial por Tempo Limitado!
            </h2>
            <p className="text-xl text-pink-100 mb-6">
              De R$ 97,90 por apenas <span className="text-3xl font-bold text-white">R$ 9,90</span>
            </p>
            <p className="text-pink-100 mb-8">
              Mais de 50% de desconto! Não perca essa oportunidade única.
            </p>
            <a 
              href="https://pay.protegidacompra.com/checkout/221eb140-9df0-4be6-aeaf-77896eba6ef2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-pink-600 font-bold py-4 px-12 rounded-2xl hover:bg-pink-50 transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
            >
              🛒COMPRAR
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-r from-gray-800 to-pink-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Transforme sua <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">Cozinha</span> hoje mesmo!
          </h2>
          <p className="text-xl text-pink-100 mb-8 leading-relaxed">
            Junte-se a milhares de pessoas que já descobriram o prazer de fazer bolos saudáveis e deliciosos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://pay.protegidacompra.com/checkout/221eb140-9df0-4be6-aeaf-77896eba6ef2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-12 rounded-2xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
            >
              🛒 COMPRAR AGORA - R$ 9,90
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-pink-200">
            <div className="flex items-center space-x-2">
              <span>🔒</span>
              <span>Pagamento 100% seguro</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>⚡</span>
              <span>Download imediato</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>✅</span>
              <span>Garantia de 7 dias</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">🧁</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">Sua Cozinha Saudável</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Transformando vidas através de receitas saudáveis e deliciosas.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg text-pink-300">Produtos</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">E-book de Bolos</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Receitas Fit</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Doces Saudáveis</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Curso Online</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg text-pink-300">Suporte</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">FAQ</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-pink-300 transition-colors duration-300">Garantia</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg text-pink-300">Contato</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center space-x-2">
                  <span>💌</span>
                  <span>contato@suacozinhasaudavel.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span>📱</span>
                  <span>(11) 98415-0123</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span>📍</span>
                  <span>São Paulo, SP</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Sua Cozinha Saudável. Feito com 💖 para pessoas especiais.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}