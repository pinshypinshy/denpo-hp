import Image from "next/image";

export default function RepresentativeMessage() {
  return (
    <section aria-labelledby="message-title" className="border-t border-line bg-cream px-6 py-20 text-brown sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="message-title" className="font-serif text-3xl sm:text-4xl">代表メッセージ</h2>
        <p className="mt-3 text-sm text-ink-soft">飯塚航大 / 慶應義塾大学理工学部3年</p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <Image src="/images/iizuka-honeycomb.jpg" alt="採れた蜂の巣を手にする飯塚航大" width={1063} height={791} className="h-auto w-full" />
          <div className="max-w-2xl space-y-5 text-base leading-8 text-ink-soft">
            <p>伝蜂の活動は、2024年6月、神奈川県小田原市根府川でニホンミツバチを育てるところから始まりました。</p>
            <p>2025年10月には、スズメバチの大群が防護ネットを噛みちぎって巣箱に侵入し、約2万匹のミツバチが犠牲になりました。それでも女王蜂は生き残りました。私たちは金網を補修し、巣を守りました。2026年3月には、巣箱の蜂がまるごと別の場所へ移ってしまったこともあります。</p>
            <p>うまくいかないことの連続でしたが、2026年4月、慶應義塾志木高等学校の生物部の協力を得て、校内に巣箱を設置しました。そして5月30日、初めての採蜜で40kgの蜂蜜を採ることができました。</p>
            <p>自然に触れる機会が少なくなった今、中高生が気軽に生きものと関われる場所をつくりたい。学校を、都市に暮らす生きものたちが集まる場所にしたい。そう考えています。</p>
            <p>いずれは、この取り組みを他の学校にも広げていきたいです。その第一歩として、まずは志木高で養蜂を続けていけるように、このプロジェクトを立ち上げました。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
