"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState("credit")
  const [installments, setInstallments] = useState("1x")
  const [showNotification, setShowNotification] = useState(false)
  const [address, setAddress] = useState({
    street: "",
    number: "",
    city: "",
    state: "",
    zipCode: "",
  })

  const scrollToProducts = () => {
    document.getElementById("area-vendas")?.scrollIntoView({ behavior: "smooth" })
  }

  const handlePurchase = (product: any) => {
    setSelectedProduct(product)
    setIsCheckoutOpen(true)
  }

  const closeCheckout = () => {
    setIsCheckoutOpen(false)
    setSelectedProduct(null)
  }

  const handleFinalPurchase = () => {
    setShowNotification(true)
    closeCheckout()

    setTimeout(() => {
      setShowNotification(false)
    }, 4000)
  }

  const getInstallmentOptions = (price: number) => {
    return [
      { value: "1x", label: `1x de R$ ${price.toFixed(2)}` },
      { value: "2x", label: `2x de R$ ${(price / 2).toFixed(2)}` },
      { value: "3x", label: `3x de R$ ${(price / 3).toFixed(2)}` },
      { value: "4x", label: `4x de R$ ${(price / 4).toFixed(2)}` },
      { value: "6x", label: `6x de R$ ${(price / 6).toFixed(2)}` },
    ]
  }

  const productDescriptions = [
    {
      name: "Bolsa LamickBeauty",
      description:
        "A Bolsa LamickBeauty é elegante, funcional e perfeita para quem busca praticidade no dia a dia. Com design moderno, acabamento reforçado e espaço ideal, ela permite organizar e transportar seus produtos de beleza com total segurança e estilo.",
    },
    {
      name: "Kit Completo LamickBeauty",
      description:
        "O Kit Completo LamickBeauty reúne os cuidados essenciais para seus cabelos com qualidade profissional e praticidade. Inclui Óleo Finalizador LuxRepair, Shampoo Lamick, Condicionador Lamick e a Bolsa LamickBeauty.",
    },
    {
      name: "Shampoo Lamick LuxRepair",
      description: "Nutre e fortalece os fios, deixando o cabelo mais macio, saudável e resistente.",
    },
    {
      name: "Condicionador Lamick LuxRepair",
      description: "Confere brilho intenso e desembaraça os fios, mantendo-os leves e sedosos.",
    },
    {
      name: "Óleo Finalizador Lamick LuxRepair",
      description:
        "Repara pontas duplas, controla o frizz e protege os fios contra agressões externas, proporcionando brilho duradouro.",
    },
    {
      name: "Gloss Labial LamickBeauty",
      description:
        "Com fórmula hidratante e brilho delicado, mantém os lábios macios e com acabamento luminoso durante todo o dia.",
    },
  ]

  const products = [
    {
      id: 1,
      name: "Bolsa LamickBeauty Couro",
      image: "https://i.pinimg.com/736x/a9/53/12/a9531297173af7234e4c2972f4ae2387.jpg",
      price: "R$ 59,90",
      priceValue: 59.9,
      installments: "ou 4x de R$ 14,95",
      rating: "★★★★☆",
      alt: "Bolsa LamickBeauty Couro marrom com acabamento refinado",
    },
    {
      id: 2,
      name: "Kit Completo LamickBeauty",
      image: "https://i.pinimg.com/736x/df/c6/0b/dfc60bc948650d78c7f04e68e83c135a.jpg",
      originalPrice: "R$ 199,99",
      price: "R$ 119,95",
      priceValue: 119.95,
      installments: "ou 4x de R$ 29,99",
      rating: "★★★★★",
      alt: "Kit completo com shampoo, condicionador, óleo e bolsa LamickBeauty",
    },
    {
      id: 3,
      name: "Shampoo Lamick LuxRepair 300ml",
      image: "https://i.pinimg.com/736x/c8/03/6d/c8036d4be422b6f1f4a66d7bd9e1ca4a.jpg",
      price: "R$ 44,90",
      priceValue: 44.9,
      installments: "ou 4x de R$ 11,22",
      rating: "★★★★☆",
      alt: "Shampoo Lamick LuxRepair 300ml em embalagem dourada",
    },
    {
      id: 4,
      name: "Condicionador Lamick LuxRepair 300ml",
      image: "https://i.pinimg.com/736x/58/b1/89/58b1897e9e20cae110be8f6be2c9ae0d.jpg",
      price: "R$ 45,90",
      priceValue: 45.9,
      installments: "ou 4x de R$ 11,47",
      rating: "★★★★☆",
      alt: "Condicionador Lamick LuxRepair 300ml em frasco dourado",
    },
    {
      id: 5,
      name: "Óleo Lamick LuxRepair 60ml",
      image: "https://i.pinimg.com/736x/fd/5b/92/fd5b92c91196588cd848bda43e18b2db.jpg",
      price: "R$ 47,30",
      priceValue: 47.3,
      installments: "ou 4x de R$ 11,82",
      rating: "★★★★★",
      alt: "Óleo capilar Lamick LuxRepair 60ml em frasco dourado",
    },
    {
      id: 6,
      name: "Gloss Hidratante Lamick 30ml",
      image: "https://i.pinimg.com/736x/f9/07/dd/f907dd65efaa39c006bfdd1932311b24.jpg",
      price: "R$ 36,99",
      priceValue: 36.99,
      installments: "ou 4x de R$ 9,24",
      rating: "★★★★☆",
      alt: "Gloss labial hidratante Lamick em embalagem transparente",
    },
  ]

  return (
    <div className="min-h-screen bg-rose-50">
      {/* Animated success notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-full duration-500">
          <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 max-w-sm">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="font-semibold">Compra realizada com sucesso!</p>
              <p className="text-sm opacity-90">{selectedProduct?.name}</p>
              <p className="text-xs opacity-75">
                Pagamento:{" "}
                {paymentMethod === "credit"
                  ? "Cartão de Crédito"
                  : paymentMethod === "debit"
                    ? "Cartão de Débito"
                    : paymentMethod === "pix"
                      ? "PIX"
                      : "Boleto"}
              </p>
            </div>
            <button onClick={() => setShowNotification(false)} className="ml-2 text-white hover:text-gray-200">
              ×
            </button>
          </div>
        </div>
      )}

      {/* Banner */}
      <header
        className="relative h-[300px] bg-cover bg-center flex items-center justify-center animate-fadeIn"
        style={{
          backgroundImage: "url('https://i.pinimg.com/736x/fe/fb/58/fefb582a9c3b2fc320f172b0337e3725.jpg')",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "LAMICKbeauty",
              description:
                "A LAMICKbeauty é referência em beleza e cuidado pessoal, oferecendo produtos de alta qualidade para realçar sua beleza natural.",
              url: typeof window !== "undefined" ? window.location.origin : "",
              logo: "https://i.pinimg.com/736x/af/1a/42/af1a424bc392c7d17c5e03fca5f6e283.jpg",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+55-11-99999-9999",
                contactType: "customer service",
                email: "contato@lamickbeauty.com",
              },
              sameAs: ["#", "#", "#"],
            }),
          }}
        />
        <div className="flex justify-end w-full max-w-6xl px-8">
          <Button
            onClick={scrollToProducts}
            className="bg-red-900 hover:bg-red-700 text-white px-9 py-6 text-xl font-bold rounded-lg transition-all duration-300 hover:scale-105"
            aria-label="Ir para seção de produtos"
          >
            Confira nossos Produtos
          </Button>
        </div>
      </header>

      {/* Logo e informações */}
      <section className="flex justify-center mt-5">
        <Image
          src="https://i.pinimg.com/736x/af/1a/42/af1a424bc392c7d17c5e03fca5f6e283.jpg"
          alt="Logo da LAMICKbeauty em dourado e branco"
          width={140}
          height={140}
          className="object-contain"
          priority
        />
      </section>

      <section className="text-center px-5 py-5 max-w-3xl mx-auto">
        <h1 className="font-serif text-red-900 text-5xl tracking-wide mb-4 text-balance">LAMICKbeauty</h1>
        <p className="font-quicksand text-xl text-gray-600 leading-relaxed text-pretty">
          A LAMICKbeauty é referência em beleza e cuidado pessoal, oferecendo produtos de alta qualidade para realçar
          sua beleza natural. Com ingredientes selecionados e embalagens sofisticadas, nossa missão é trazer mais
          autoestima e bem-estar para todos.
        </p>
      </section>

      {/* Oferta */}
      <section className="text-center my-10 animate-fadeInUp">
        <Image
          src="https://i.pinimg.com/736x/df/c6/0b/dfc60bc948650d78c7f04e68e83c135a.jpg"
          alt="Imagem de oferta especial da LAMICKbeauty"
          width={350}
          height={350}
          className="mx-auto rounded-lg transition-transform duration-300 hover:scale-105"
        />
      </section>

      {/* Título da área de vendas */}
      <h2 className="text-center font-serif text-red-900 text-4xl mb-5 mt-10 text-balance">Produtos</h2>

      {/* Área de vendas */}
      <main id="area-vendas" className="bg-rose-100 px-5 py-5">
        <div className="flex flex-wrap justify-center gap-5 max-w-7xl mx-auto">
          {products.map((product) => (
            <Card
              key={product.id}
              className="w-full max-w-[260px] bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-5 text-center">
                <h3 className="font-serif text-xl mb-2.5 text-gray-800 text-balance">{product.name}</h3>
                <div className="mb-4">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.alt}
                    width={220}
                    height={220}
                    className="w-full rounded-lg transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                {product.originalPrice && (
                  <p className="text-red-600 line-through text-base font-ubuntu">{product.originalPrice}</p>
                )}
                <p className="font-bold text-red-900 font-ubuntu text-xl">{product.price}</p>
                <p className="text-gray-600 text-base font-ubuntu">{product.installments}</p>
                <p className="text-yellow-500 text-lg mt-1" aria-label={`Avaliação: ${product.rating}`}>
                  {product.rating}
                </p>
                <Button
                  onClick={() => handlePurchase(product)}
                  className="mt-3 bg-red-900 hover:bg-red-700 text-white px-4 py-2 font-ubuntu transition-all duration-300 hover:scale-105"
                  aria-label={`Comprar ${product.name}`}
                >
                  Comprar agora
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {isCheckoutOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 zoom-in-95 duration-500">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-red-900 animate-in slide-in-from-left-2 duration-700">
                  Finalizar Compra
                </h3>
                <button
                  onClick={closeCheckout}
                  className="text-gray-500 hover:text-gray-700 text-2xl transition-all duration-200 hover:scale-110 hover:rotate-90"
                  aria-label="Fechar"
                >
                  ×
                </button>
              </div>

              {/* Product Info */}
              <div className="mb-6 p-4 bg-rose-50 rounded-lg animate-in slide-in-from-left-3 duration-700 delay-100">
                <h4 className="font-semibold text-gray-800">{selectedProduct.name}</h4>
                <p className="text-red-900 font-bold text-lg">{selectedProduct.price}</p>
              </div>

              {/* Payment Method */}
              <div className="mb-6 animate-in slide-in-from-left-3 duration-700 delay-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">Forma de Pagamento</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                >
                  <option value="credit">Cartão de Crédito</option>
                  <option value="debit">Cartão de Débito</option>
                  <option value="pix">PIX</option>
                  <option value="boleto">Boleto Bancário</option>
                </select>
              </div>

              {/* Installments */}
              {paymentMethod === "credit" && (
                <div className="mb-6 animate-in slide-in-from-right-3 duration-500">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parcelas</label>
                  <select
                    value={installments}
                    onChange={(e) => setInstallments(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  >
                    {getInstallmentOptions(selectedProduct.priceValue).map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Address */}
              <div className="mb-6 animate-in slide-in-from-left-3 duration-700 delay-300">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Endereço de Entrega</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="CEP"
                    value={address.zipCode}
                    onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  />
                  <input
                    type="text"
                    placeholder="Rua"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  />
                  <input
                    type="text"
                    placeholder="Número"
                    value={address.number}
                    onChange={(e) => setAddress({ ...address, number: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  />
                  <input
                    type="text"
                    placeholder="Cidade"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  />
                  <input
                    type="text"
                    placeholder="Estado"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 transition-all duration-200 focus:scale-105"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 animate-in slide-in-from-bottom-3 duration-700 delay-400">
                <Button
                  onClick={closeCheckout}
                  variant="outline"
                  className="flex-1 bg-transparent transition-all duration-200 hover:scale-105"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleFinalPurchase}
                  className="flex-1 bg-red-900 hover:bg-red-700 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Finalizar Compra
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Descrição dos produtos */}
      <section className="px-10 py-10 bg-rose-50">
        <h2 className="text-center text-red-900 font-serif text-4xl mb-8 text-balance">Detalhes dos Produtos</h2>
        <div className="max-w-4xl mx-auto">
          {productDescriptions.map((item, index) => (
            <div key={index} className="mb-6 pb-5 border-b border-red-200/30">
              <h3 className="text-red-900 font-serif mb-1 text-xl text-balance">{item.name}</h3>
              <p className="font-quicksand text-gray-600 text-lg leading-relaxed text-pretty">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-red-900 text-white text-center px-4 py-8 mt-10">
        <p className="mb-1 font-quicksand">&copy; 2025 LAMICKbeauty - Todos os direitos reservados</p>
        <p className="mb-2 font-quicksand">
          Contato:{" "}
          <a href="mailto:contato@lamickbeauty.com" className="hover:underline">
            contato@lamickbeauty.com
          </a>{" "}
          | WhatsApp:{" "}
          <a href="https://wa.me/5511999999999" className="hover:underline">
            (11) 99999-9999
          </a>
        </p>
        <nav className="mt-2" aria-label="Redes sociais">
          <a href="#" className="text-white mx-2 font-bold hover:underline" aria-label="Instagram da LAMICKbeauty">
            Instagram
          </a>
          {" | "}
          <a href="#" className="text-white mx-2 font-bold hover:underline" aria-label="Facebook da LAMICKbeauty">
            Facebook
          </a>
          {" | "}
          <a href="#" className="text-white mx-2 font-bold hover:underline" aria-label="TikTok da LAMICKbeauty">
            TikTok
          </a>
        </nav>
      </footer>
    </div>
  )
}
