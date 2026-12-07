// Shared prop firm data for programmatic SEO pages
import type { Locale } from '@/lib/i18n/config';

export interface PropFirm {
    id: number;
    slug: string;
    name: string;
    rating: number;
    verified: boolean;
    maxDD: string;
    profitSplit: string;
    price: string;
    oldPrice: string;
    coupon: string;
    offer: string;
    link: string;
    logoUrl: string;
    platforms: string[];
    challengeType: '2-Step' | '1-Step' | 'Instant';
    marketType: 'forex' | 'futures' | 'perpetuals';
    features: {
        instantFunding: boolean;
        hftAllowed: boolean;
        newsTrading: boolean;
        cryptoPayout: boolean;
        usaAccepted: boolean;
        noTimeLimit: boolean;
        weeklyPayouts: boolean;
    };
    payoutDays: number;
    capitalPricing: {
        [key: number]: { price: string; oldPrice: string };
    };
    // SEO & Content
    description: {
        en: string;
        ro: string;
        es: string;
    };
    pros: {
        en: string[];
        ro: string[];
        es: string[];
    };
    cons: {
        en: string[];
        ro: string[];
        es: string[];
    };
}

export const allPropFirms: PropFirm[] = [
    {
        id: 1,
        slug: 'ftmo',
        name: 'FTMO',
        rating: 4.9,
        verified: true,
        maxDD: '10%',
        profitSplit: '80-90%',
        price: '$476',
        oldPrice: '$595',
        coupon: 'No Code',
        offer: '20% OFF',
        link: 'https://join.ftmo.com/4354',
        logoUrl: '/logos/ftmo.png',
        platforms: ['MT4/5', 'cTrader', 'DXtrade'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: false,
        },
        payoutDays: 14,
        capitalPricing: {
            10000: { price: '$170', oldPrice: '$170' },
            25000: { price: '$275', oldPrice: '$275' },
            50000: { price: '$380', oldPrice: '$380' },
            100000: { price: '$476', oldPrice: '$595' },
            200000: { price: '$1190', oldPrice: '$1190' },
        },
        description: {
            en: 'FTMO is the most trusted prop trading firm in the industry. With over 7 years of experience and $100M+ paid to traders, FTMO offers a reliable path to funded trading with transparent rules and consistent payouts.',
            ro: 'FTMO este cea mai de încredere firmă prop trading din industrie. Cu peste 7 ani de experiență și $100M+ plătite traderilor, FTMO oferă o cale fiabilă către trading finanțat cu reguli transparente și plăți consistente.',
            es: 'FTMO es la firma de prop trading más confiable de la industria. Con más de 7 años de experiencia y $100M+ pagados a traders, FTMO ofrece un camino confiable hacia el trading financiado con reglas transparentes y pagos consistentes.'
        },
        pros: {
            en: ['Industry leader with best reputation', 'Transparent and fair rules', 'Up to 90% profit split', 'Multiple platform options', 'No time limit on challenges'],
            ro: ['Lider în industrie cu cea mai bună reputație', 'Reguli transparente și corecte', 'Până la 90% împărțire profit', 'Multiple opțiuni de platformă', 'Fără limită de timp la challenge'],
            es: ['Líder de la industria con mejor reputación', 'Reglas transparentes y justas', 'Hasta 90% división de ganancias', 'Múltiples opciones de plataforma', 'Sin límite de tiempo en desafíos']
        },
        cons: {
            en: ['Higher prices than competitors', 'Not available in USA', 'No HFT/scalping allowed'],
            ro: ['Prețuri mai mari decât concurenții', 'Nu este disponibil în SUA', 'HFT/scalping nu este permis'],
            es: ['Precios más altos que competidores', 'No disponible en EE.UU.', 'HFT/scalping no permitido']
        }
    },
    {
        id: 2,
        slug: 'tradingcult',
        name: 'TradingCult',
        rating: 4.8,
        verified: true,
        maxDD: '10%',
        profitSplit: 'Up to 95%',
        price: '$499',
        oldPrice: '$499',
        coupon: 'AFF370DC',
        offer: 'Up to 62% OFF (Black Friday)',
        link: 'https://pro.tradingcult.com?ref=AFF370DC',
        logoUrl: '/logos/tradingcult.png',
        platforms: ['MT4'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: true,
            noTimeLimit: true,
            weeklyPayouts: false,
        },
        payoutDays: 14,
        capitalPricing: {
            10000: { price: '$99', oldPrice: '$99' },
            25000: { price: '$199', oldPrice: '$199' },
            50000: { price: '$299', oldPrice: '$299' },
            100000: { price: '$499', oldPrice: '$499' },
            200000: { price: '$999', oldPrice: '$999' },
        },
        description: {
            en: 'TradingCult offers some of the best value in prop trading with up to 95% profit split and competitive pricing. Known for fast payouts and instant funding options.',
            ro: 'TradingCult oferă unele dintre cele mai bune valori în prop trading cu până la 95% împărțire profit și prețuri competitive. Cunoscut pentru plăți rapide și opțiuni de finanțare instantă.',
            es: 'TradingCult ofrece algunos de los mejores valores en prop trading con hasta 95% de división de ganancias y precios competitivos. Conocido por pagos rápidos y opciones de financiación instantánea.'
        },
        pros: {
            en: ['Up to 95% profit split', 'USA traders accepted', 'Instant funding available', 'Competitive pricing', 'Fast payouts'],
            ro: ['Până la 95% împărțire profit', 'Traderi din SUA acceptați', 'Finanțare instantă disponibilă', 'Prețuri competitive', 'Plăți rapide'],
            es: ['Hasta 95% división de ganancias', 'Traders de EE.UU. aceptados', 'Financiación instantánea disponible', 'Precios competitivos', 'Pagos rápidos']
        },
        cons: {
            en: ['MT4 only', 'Newer firm', 'Less established reputation'],
            ro: ['Doar MT4', 'Firmă mai nouă', 'Reputație mai puțin stabilită'],
            es: ['Solo MT4', 'Firma más nueva', 'Reputación menos establecida']
        }
    },
    {
        id: 3,
        slug: 'fundednext',
        name: 'FundedNext',
        rating: 4.8,
        verified: true,
        maxDD: '10%',
        profitSplit: '80-95%',
        price: '$549',
        oldPrice: '$549',
        coupon: 'REFUYFOQR',
        offer: '5% OFF',
        link: 'https://fundednext.com/',
        logoUrl: '/logos/fundednext.png',
        platforms: ['MT4', 'MT5', 'cTrader', 'Match-Trader'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            6000: { price: '$59', oldPrice: '$59' },
            15000: { price: '$119', oldPrice: '$119' },
            25000: { price: '$199', oldPrice: '$199' },
            50000: { price: '$299', oldPrice: '$299' },
            100000: { price: '$549', oldPrice: '$549' },
            200000: { price: '$1099', oldPrice: '$1099' },
        },
        description: {
            en: 'FundedNext offers one of the fastest payout systems in the industry with same-day processing. They feature 15% profit sharing during the challenge phase and up to 95% after.',
            ro: 'FundedNext oferă unul dintre cele mai rapide sisteme de plată din industrie cu procesare în aceeași zi. Oferă 15% împărtășire profit în timpul fazei de challenge și până la 95% după.',
            es: 'FundedNext ofrece uno de los sistemas de pago más rápidos de la industria con procesamiento el mismo día. Ofrecen 15% de participación en ganancias durante la fase de desafío y hasta 95% después.'
        },
        pros: {
            en: ['Same-day payouts', 'Earn 15% during challenge', 'Multiple platforms', 'Up to 95% profit split', 'Weekly payouts available'],
            ro: ['Plăți în aceeași zi', 'Câștigă 15% în timpul challenge-ului', 'Platforme multiple', 'Până la 95% împărțire profit', 'Plăți săptămânale disponibile'],
            es: ['Pagos el mismo día', 'Gana 15% durante el desafío', 'Múltiples plataformas', 'Hasta 95% división de ganancias', 'Pagos semanales disponibles']
        },
        cons: {
            en: ['Not available in USA', 'Higher starting prices', 'Strict trading rules'],
            ro: ['Nu este disponibil în SUA', 'Prețuri de start mai mari', 'Reguli de trading stricte'],
            es: ['No disponible en EE.UU.', 'Precios iniciales más altos', 'Reglas de trading estrictas']
        }
    },
    {
        id: 4,
        slug: 'fundingpips',
        name: 'FundingPips',
        rating: 4.8,
        verified: true,
        maxDD: '10%',
        profitSplit: '80-100%',
        price: '$399',
        oldPrice: '$399',
        coupon: 'b5420489',
        offer: '5% OFF',
        link: 'https://app.fundingpips.com/register?ref=b5420489',
        logoUrl: '/logos/fundingpips.png',
        platforms: ['Match-Trader', 'cTrader', 'TradeLocker'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 7,
        capitalPricing: {
            5000: { price: '$32', oldPrice: '$32' },
            10000: { price: '$60', oldPrice: '$60' },
            25000: { price: '$139', oldPrice: '$139' },
            50000: { price: '$239', oldPrice: '$239' },
            100000: { price: '$399', oldPrice: '$399' },
        },
        description: {
            en: 'FundingPips offers up to 100% profit split with scaling and some of the fastest payouts in the industry. Known for fair rules and excellent customer support.',
            ro: 'FundingPips oferă până la 100% împărțire profit cu scaling și unele dintre cele mai rapide plăți din industrie. Cunoscut pentru reguli corecte și suport excelent.',
            es: 'FundingPips ofrece hasta 100% de división de ganancias con escalado y algunos de los pagos más rápidos de la industria. Conocido por reglas justas y excelente soporte.'
        },
        pros: {
            en: ['Up to 100% profit split', 'Weekly payouts', 'Competitive pricing', 'No time limit', 'Multiple modern platforms'],
            ro: ['Până la 100% împărțire profit', 'Plăți săptămânale', 'Prețuri competitive', 'Fără limită de timp', 'Platforme moderne multiple'],
            es: ['Hasta 100% división de ganancias', 'Pagos semanales', 'Precios competitivos', 'Sin límite de tiempo', 'Múltiples plataformas modernas']
        },
        cons: {
            en: ['Not available in USA', 'No MT4/MT5', 'Newer in the market'],
            ro: ['Nu este disponibil în SUA', 'Fără MT4/MT5', 'Mai nou pe piață'],
            es: ['No disponible en EE.UU.', 'Sin MT4/MT5', 'Más nuevo en el mercado']
        }
    },
    {
        id: 5,
        slug: 'funderpro',
        name: 'FunderPro',
        rating: 4.8,
        verified: true,
        maxDD: '10%',
        profitSplit: '80-90%',
        price: '$549',
        oldPrice: '$549',
        coupon: 'hgc',
        offer: '20% OFF',
        link: 'https://funderpro.cxclick.com/visit/?bta=35241&nci=5350',
        logoUrl: '/logos/funderpro.png',
        platforms: ['TradeLocker', 'MT4', 'MT5', 'cTrader'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            25000: { price: '$249', oldPrice: '$249' },
            50000: { price: '$349', oldPrice: '$349' },
            100000: { price: '$549', oldPrice: '$549' },
            200000: { price: '$1099', oldPrice: '$1099' },
        },
        description: {
            en: 'FunderPro offers same-day payouts and a wide range of platforms including the popular TradeLocker. Great for traders who want fast access to their profits.',
            ro: 'FunderPro oferă plăți în aceeași zi și o gamă largă de platforme inclusiv popularul TradeLocker. Excelent pentru traderii care doresc acces rapid la profiturile lor.',
            es: 'FunderPro ofrece pagos el mismo día y una amplia gama de plataformas incluyendo el popular TradeLocker. Excelente para traders que quieren acceso rápido a sus ganancias.'
        },
        pros: {
            en: ['Same-day payouts', 'Multiple platforms', 'Weekly payouts', 'No time limit', '20% permanent discount'],
            ro: ['Plăți în aceeași zi', 'Platforme multiple', 'Plăți săptămânale', 'Fără limită de timp', '20% reducere permanentă'],
            es: ['Pagos el mismo día', 'Múltiples plataformas', 'Pagos semanales', 'Sin límite de tiempo', '20% descuento permanente']
        },
        cons: {
            en: ['Not available in USA', 'Higher starting capital', 'No HFT allowed'],
            ro: ['Nu este disponibil în SUA', 'Capital de start mai mare', 'HFT nu este permis'],
            es: ['No disponible en EE.UU.', 'Capital inicial más alto', 'HFT no permitido']
        }
    },
    {
        id: 6,
        slug: 'the-concept-trading',
        name: 'The Concept Trading',
        rating: 4.8,
        verified: true,
        maxDD: '6% (Static)',
        profitSplit: 'Up to 90%',
        price: '$997',
        oldPrice: '$997',
        coupon: 'RESOLVE35',
        offer: '35% OFF',
        link: 'https://theconcepttrading.com/ref/1837/',
        logoUrl: '/logos/the-trading-concept.jpg',
        platforms: ['MT4', 'MT5'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: true,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 2,
        capitalPricing: {
            5000: { price: '$65', oldPrice: '$65' },
            10000: { price: '$110', oldPrice: '$110' },
            100000: { price: '$997', oldPrice: '$997' },
        },
        description: {
            en: 'The Concept Trading is known for instant funding options and accepting USA traders. They use a static drawdown which some traders prefer for better risk management.',
            ro: 'The Concept Trading este cunoscut pentru opțiuni de finanțare instantă și acceptarea traderilor din SUA. Folosesc un drawdown static pe care unii traderi îl preferă pentru un management mai bun al riscului.',
            es: 'The Concept Trading es conocido por opciones de financiación instantánea y aceptar traders de EE.UU. Usan un drawdown estático que algunos traders prefieren para mejor gestión de riesgo.'
        },
        pros: {
            en: ['USA traders accepted', 'Instant funding option', 'Static drawdown', 'Fast 2-day payouts', '35% discount available'],
            ro: ['Traderi din SUA acceptați', 'Opțiune de finanțare instantă', 'Drawdown static', 'Plăți rapide în 2 zile', '35% reducere disponibilă'],
            es: ['Traders de EE.UU. aceptados', 'Opción de financiación instantánea', 'Drawdown estático', 'Pagos rápidos en 2 días', '35% descuento disponible']
        },
        cons: {
            en: ['Stricter 6% drawdown', 'Limited platform options', 'Higher base prices'],
            ro: ['Drawdown mai strict de 6%', 'Opțiuni limitate de platformă', 'Prețuri de bază mai mari'],
            es: ['Drawdown más estricto del 6%', 'Opciones de plataforma limitadas', 'Precios base más altos']
        }
    },
    {
        id: 7,
        slug: 'funderpro-futures',
        name: 'FunderPro Futures',
        rating: 4.7,
        verified: true,
        maxDD: '10%',
        profitSplit: '80-90%',
        price: '$549',
        oldPrice: '$549',
        coupon: 'HGC',
        offer: '10% OFF',
        link: 'https://checkout.funderprofutures.com/products?aff=hgc',
        logoUrl: '/logos/funderpro-futures.png',
        platforms: ['TradeLocker', 'NinjaTrader', 'Rithmic'],
        challengeType: '2-Step',
        marketType: 'futures',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: true,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            25000: { price: '$249', oldPrice: '$249' },
            50000: { price: '$349', oldPrice: '$349' },
            100000: { price: '$549', oldPrice: '$549' },
            200000: { price: '$1099', oldPrice: '$1099' },
        },
        description: {
            en: 'FunderPro Futures brings the same reliable service to futures traders. Same-day payouts, USA accepted, and competitive pricing make it a top choice for futures trading.',
            ro: 'FunderPro Futures aduce același serviciu de încredere traderilor de futures. Plăți în aceeași zi, SUA acceptat și prețuri competitive îl fac o alegere de top pentru trading pe futures.',
            es: 'FunderPro Futures trae el mismo servicio confiable a traders de futuros. Pagos el mismo día, EE.UU. aceptado y precios competitivos lo hacen una opción top para trading de futuros.'
        },
        pros: {
            en: ['Same-day payouts', 'USA traders accepted', 'Weekly payouts', 'Multiple futures platforms', '20% permanent discount'],
            ro: ['Plăți în aceeași zi', 'Traderi din SUA acceptați', 'Plăți săptămânale', 'Platforme multiple de futures', '20% reducere permanentă'],
            es: ['Pagos el mismo día', 'Traders de EE.UU. aceptados', 'Pagos semanales', 'Múltiples plataformas de futuros', '20% descuento permanente']
        },
        cons: {
            en: ['Futures only', 'Higher capital requirements', 'Newer in the market'],
            ro: ['Doar futures', 'Cerințe de capital mai mari', 'Mai nou pe piață'],
            es: ['Solo futuros', 'Requisitos de capital más altos', 'Más nuevo en el mercado']
        }
    },

    {
        id: 10,
        slug: 'dominion-funding',
        name: 'Dominion Funding',
        rating: 4.6,
        verified: true,
        maxDD: '10%',
        profitSplit: '80%',
        price: '$549',
        oldPrice: '$549',
        coupon: 'BF2026',
        offer: '40% OFF (Black Friday)',
        link: 'https://dominionfunding.trade//?affId=06bqracaI4',
        logoUrl: '/logos/dominion-funding.png',
        platforms: ['cTrader', 'Match-Trader'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: false,
        },
        payoutDays: 14,
        capitalPricing: {
            7500: { price: '$89', oldPrice: '$89' },
            10000: { price: '$119', oldPrice: '$119' },
            25000: { price: '$249', oldPrice: '$249' },
            50000: { price: '$349', oldPrice: '$349' },
            100000: { price: '$549', oldPrice: '$549' },
        },
        description: {
            en: 'Dominion Funding offers a 30% discount with modern platforms. Good option for forex traders looking for value.',
            ro: 'Dominion Funding oferă o reducere de 30% cu platforme moderne. Opțiune bună pentru traderii forex care caută valoare.',
            es: 'Dominion Funding ofrece un 30% de descuento con plataformas modernas. Buena opción para traders de forex que buscan valor.'
        },
        pros: {
            en: ['30% permanent discount', 'Modern platforms', 'No time limit', 'Competitive pricing', 'Crypto payouts'],
            ro: ['30% reducere permanentă', 'Platforme moderne', 'Fără limită de timp', 'Prețuri competitive', 'Plăți crypto'],
            es: ['30% descuento permanente', 'Plataformas modernas', 'Sin límite de tiempo', 'Precios competitivos', 'Pagos crypto']
        },
        cons: {
            en: ['Not available in USA', 'Only 80% profit split', 'No weekly payouts'],
            ro: ['Nu este disponibil în SUA', 'Doar 80% împărțire profit', 'Fără plăți săptămânale'],
            es: ['No disponible en EE.UU.', 'Solo 80% división de ganancias', 'Sin pagos semanales']
        }
    },
    {
        id: 11,
        slug: 'funded-futures-network',
        name: 'Funded Futures Network',
        rating: 4.7,
        verified: true,
        maxDD: 'EOD Trailing',
        profitSplit: '80-90%',
        price: '$104.40',
        oldPrice: '$348',
        coupon: 'NEXUS',
        offer: '70% OFF (Nexus) / 50% OFF + BOGO (MAX)',
        link: 'https://app.fundedfuturesnetwork.com/?ref=HERGHILIGIU-CRISTIAN',
        logoUrl: '/logos/funded-futures-network.png',
        platforms: ['Nexus Trader', 'Rithmic', 'DeepCharts', 'Quantower', 'MotiveWave', 'EdgeProX'],
        challengeType: '2-Step',
        marketType: 'futures',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: true,
            noTimeLimit: false,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            25000: { price: '$44.40', oldPrice: '$148' },
            50000: { price: '$53.40', oldPrice: '$178' },
            100000: { price: '$104.40', oldPrice: '$348' },
            150000: { price: '$122.40', oldPrice: '$408' },
            250000: { price: '$197.40', oldPrice: '$658' },
        },
        description: {
            en: 'Funded Futures Network is a top-rated futures prop firm with same-day payouts and up to 90% profit split (STEADY accounts). They use EOD (End-of-Day) drawdown — the most trader-friendly type — and have an average support response time of just 10 seconds. With 300,000+ accounts and $57M+ paid out, FFN is one of the most trusted firms for futures traders. Use code NEXUS for 70% off Nexus Connect evaluations or 50% OFF + Buy 1 Get 1 Free on MAX accounts.',
            ro: 'Funded Futures Network este o firmă prop de top pentru futures cu plăți în aceeași zi și până la 90% împărțire profit (conturi STEADY). Folosesc drawdown EOD (End-of-Day) — cel mai favorabil tip pentru traderi — și au un timp mediu de răspuns suport de doar 10 secunde. Cu peste 300.000 de conturi și $57M+ plătiți, FFN este una dintre cele mai de încredere firme. Folosiți codul NEXUS pentru 70% reducere la evaluările Nexus Connect sau 50% OFF + BOGO pe conturi MAX.',
            es: 'Funded Futures Network es una firma prop de futuros de primer nivel con pagos el mismo día y hasta 90% de división de ganancias (cuentas STEADY). Usan drawdown EOD (End-of-Day) — el tipo más amigable para traders — y tienen un tiempo promedio de respuesta de soporte de solo 10 segundos. Con más de 300,000 cuentas y $57M+ pagados, FFN es una de las firmas más confiables. Usa el código NEXUS para 70% de descuento en evaluaciones Nexus Connect o 50% OFF + BOGO en cuentas MAX.'
        },
        pros: {
            en: ['70% OFF with code NEXUS (Nexus platform)', '50% OFF + BOGO on MAX accounts', 'Same-day payouts', 'Up to 90% profit split (STEADY)', 'EOD drawdown (most trader-friendly)', 'Avg. 10 sec support response', '300,000+ accounts funded', 'Skip-the-eval / Instant funded option', 'USA accepted'],
            ro: ['70% reducere cu codul NEXUS (platforma Nexus)', '50% reducere + BOGO pe conturile MAX', 'Plăți în aceeași zi', 'Până la 90% împărțire profit (STEADY)', 'Drawdown EOD (cel mai favorabil)', 'Suport cu răspuns mediu de 10 sec', '300.000+ conturi finanțate', 'Opțiune Skip-the-eval disponibilă', 'SUA acceptat'],
            es: ['70% descuento con código NEXUS (plataforma Nexus)', '50% descuento + BOGO en cuentas MAX', 'Pagos el mismo día', 'Hasta 90% división de ganancias (STEADY)', 'Drawdown EOD (más amigable para traders)', 'Tiempo de respuesta de soporte de 10 seg', '300,000+ cuentas financiadas', 'Opción Skip-the-eval disponible', 'EE.UU. aceptado']
        },
        cons: {
            en: ['Futures only (no forex)', 'Minimum payout $500', 'Consistency rule (40% on MAX / 52% on STEADY)', 'Live review triggers after 4 payouts per account'],
            ro: ['Doar futures (fără forex)', 'Plată minimă $500', 'Regulă de consistență (40% pe MAX / 52% pe STEADY)', 'Revizuire live se declanșează după 4 plăți per cont'],
            es: ['Solo futuros (sin forex)', 'Pago mínimo $500', 'Regla de consistencia (40% en MAX / 52% en STEADY)', 'Revisión en vivo se activa después de 4 pagos por cuenta']
        }
    },

    {
        id: 15,
        slug: 'instantfunding',
        name: 'InstantFunding',
        rating: 4.7,
        verified: true,
        maxDD: '10%',
        profitSplit: '80%',
        price: '$39',
        oldPrice: '$39',
        coupon: 'IF30',
        offer: '30% OFF (Pro & Lite)',
        link: 'https://instantfunding.com/?partner=419',
        logoUrl: '/logos/instantfunding.png',
        platforms: ['MT5', 'cTrader', 'Match-Trader'],
        challengeType: '2-Step',
        marketType: 'forex',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: true,
            noTimeLimit: true,
            weeklyPayouts: false,
        },
        payoutDays: 14,
        capitalPricing: {
            5000: { price: '$39', oldPrice: '$39' },
            10000: { price: '$63', oldPrice: '$63' },
            25000: { price: '$149', oldPrice: '$149' },
            50000: { price: '$254', oldPrice: '$254' },
            100000: { price: '$439', oldPrice: '$439' },
            200000: { price: '$999', oldPrice: '$999' },
        },
        description: {
            en: 'InstantFunding offers competitive pricing and accepts USA traders with multiple platform options.',
            ro: 'InstantFunding oferă prețuri competitive și acceptă traderi din SUA cu multiple opțiuni de platformă.',
            es: 'InstantFunding ofrece precios competitivos y acepta traders de EE.UU. con múltiples opciones de plataforma.'
        },
        pros: {
            en: ['USA traders accepted', 'Low starting prices', 'Multiple platforms', 'No time limit', 'Crypto payouts'],
            ro: ['Traderi din SUA acceptați', 'Prețuri de start mici', 'Platforme multiple', 'Fără limită de timp', 'Plăți crypto'],
            es: ['Traders de EE.UU. aceptados', 'Precios iniciales bajos', 'Múltiples plataformas', 'Sin límite de tiempo', 'Pagos crypto']
        },
        cons: {
            en: ['Only 80% profit split', 'Discount code not valid on every program', '14-day payout cycle'],
            ro: ['Doar 80% împărțire profit', 'Codul de reducere nu e valabil pe toate programele', 'Ciclu de plată de 14 zile'],
            es: ['Solo 80% división de ganancias', 'El código no es válido en todos los programas', 'Ciclo de pago de 14 días']
        }
    },
    {
        id: 19,
        slug: 'nexgen-protrader-funding',
        name: 'Nexgen ProTrader Funding',
        rating: 4.7,
        verified: true,
        maxDD: '3-7%',
        profitSplit: '100%',
        price: '$63.80/mo',
        oldPrice: '$319',
        coupon: 'PFH',
        offer: '80% OFF',
        link: 'https://nexgenprotraderfunding.com/?linkId=lp_263534&sourceId=herghiligiu-cristian&tenantId=protraderfunding&affS1=profirmshub',
        logoUrl: '/logos/nexgen-protrader.jpg',
        platforms: ['TradingView', 'Sierra Chart', 'CQG', 'Multi Charts', 'Bluewater', 'Agenda Trader', 'ZlanTrader', 'AdvancedTS', 'MotiveWave', 'Book Map', 'Jigsaw', 'Linn Soft', 'Rocket Scooter', 'Go Charting'],
        challengeType: '1-Step',
        marketType: 'futures',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: false,
            usaAccepted: true,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            25000: { price: '$29.80/mo', oldPrice: '$149' },
            50000: { price: '$49.80/mo', oldPrice: '$249' },
            75000: { price: '$59.80/mo', oldPrice: '$299' },
            100000: { price: '$63.80/mo', oldPrice: '$319' },
            150000: { price: '$79.80/mo', oldPrice: '$399' },
        },
        description: {
            en: 'Nexgen ProTrader Funding offers an innovative subscription-based futures evaluation program. With just 1 day to pass and up to 100% profit split after 16 payouts, it\'s perfect for consistent traders looking for affordable entry into futures trading.',
            ro: 'Nexgen ProTrader Funding oferă un program innovativ de evaluare futures bazat pe abonament. Cu doar 1 zi pentru a trece și până la 100% împărțire profit după 16 plăți, este perfect pentru traderii constanți care caută o intrare accesibilă în trading pe futures.',
            es: 'Nexgen ProTrader Funding ofrece un innovador programa de evaluación de futuros basado en suscripción. Con solo 1 día para pasar y hasta 100% de división de ganancias después de 16 pagos, es perfecto para traders consistentes que buscan una entrada asequible al trading de futuros.'
        },
        pros: {
            en: ['80% OFF Evals (Code: PFH)', '40% OFF Instant & Activation (Code: PFH40)', 'Up to 100% profit split', '1-Step evaluation', 'USA traders accepted', 'Subscription-based (low entry cost)', 'Same Drawdown in ALL accounts (Evals and Funded)', 'Up to 5 funded accounts', 'Built-in trade copier available'],
            ro: ['80% reducere Evaluări (Cod: PFH)', '40% reducere Instant & Activare (Cod: PFH40)', 'Până la 100% împărțire profit', 'Evaluare 1-Step', 'Traderi din SUA acceptați', 'Bazat pe abonament (cost de intrare redus)', 'Același Drawdown în TOATE conturile (Evaluare și Finanțate)', 'Până la 5 conturi finanțate', 'Trade copier integrat disponibil'],
            es: ['80% dto. Evaluaciones (Código: PFH)', '40% dto. Instantáneas y Activación (Código: PFH40)', 'Hasta 100% división de ganancias', 'Evaluación 1-Step', 'Traders de EE.UU. aceptados', 'Basado en suscripción (bajo costo de entrada)', 'Mismo Drawdown en TODAS las cuentas (Evaluación y Financiadas)', 'Hasta 5 cuentas financiadas', 'Copiadora de operaciones integrada disponible']
        },
        cons: {
            en: ['Futures only', 'Subscription model (recurring payments)'],
            ro: ['Doar futures', 'Model de abonament (plăți recurente)'],
            es: ['Solo futuros', 'Modelo de suscripción (pagos recurrentes)']
        }
    },
    {
        id: 22,
        slug: 'vest-markets',
        name: 'Vest Markets',
        rating: 4.5,
        verified: true,
        maxDD: '4% (no daily limit)',
        profitSplit: 'Up to 95%',
        price: '$380',
        oldPrice: '$400',
        coupon: 'R2PROPFIRMSHUB',
        offer: '5% OFF',
        link: 'https://next.vestmarkets.com/r/r2propfirmshub',
        logoUrl: '/logos/vest-markets.png',
        platforms: ['Vest Web Terminal'],
        challengeType: 'Instant',
        marketType: 'perpetuals',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            500: { price: '$9.50', oldPrice: '$10' },
            5000: { price: '$190', oldPrice: '$200' },
            10000: { price: '$380', oldPrice: '$400' },
            25000: { price: '$950', oldPrice: '$1,000' },
            50000: { price: '$1,900', oldPrice: '$2,000' },
        },
        description: {
            en: 'Vest Markets is a perpetuals prop firm from Vest Labs (backed by Coinbase, Jane Street and Portal Ventures) offering instant funded accounts from $500 up to $50,000 with no evaluation. Trade crypto, stock and commodity perpetuals 24/7 with up to 100x leverage, no daily loss limit and up to 95% profit split. Profits are settled instantly in USDC directly to your wallet. Accounts are simulated. Use code R2PROPFIRMSHUB for 5% OFF.',
            ro: 'Vest Markets este o firmă prop pentru perpetuals de la Vest Labs (susținută de Coinbase, Jane Street și Portal Ventures) care oferă conturi finanțate instant de la $500 până la $50.000, fără evaluare. Tranzacționezi perpetuals pe crypto, acțiuni și mărfuri 24/7, cu levier de până la 100x, fără limită de pierdere zilnică și până la 95% împărțire profit. Profiturile sunt plătite instant în USDC direct în wallet. Conturile sunt simulate. Folosește codul R2PROPFIRMSHUB pentru 5% reducere.',
            es: 'Vest Markets es una firma prop de perpetuos de Vest Labs (respaldada por Coinbase, Jane Street y Portal Ventures) que ofrece cuentas financiadas al instante desde $500 hasta $50,000 sin evaluación. Opera perpetuos de cripto, acciones y materias primas 24/7 con apalancamiento de hasta 100x, sin límite de pérdida diaria y hasta 95% de división de ganancias. Las ganancias se liquidan al instante en USDC directamente en tu wallet. Las cuentas son simuladas. Usa el código R2PROPFIRMSHUB para un 5% de descuento.'
        },
        pros: {
            en: ['Instant funding - no evaluation', 'Up to 95% profit split', 'Instant USDC payouts to your wallet', 'No daily loss limit', 'Up to 100x leverage', 'Crypto, stocks & commodities 24/7', '5% OFF with code R2PROPFIRMSHUB'],
            ro: ['Finanțare instant - fără evaluare', 'Până la 95% împărțire profit', 'Plăți instant în USDC în wallet', 'Fără limită de pierdere zilnică', 'Levier de până la 100x', 'Crypto, acțiuni și mărfuri 24/7', '5% reducere cu codul R2PROPFIRMSHUB'],
            es: ['Financiación instantánea - sin evaluación', 'Hasta 95% de división de ganancias', 'Pagos instantáneos en USDC a tu wallet', 'Sin límite de pérdida diaria', 'Apalancamiento de hasta 100x', 'Cripto, acciones y materias primas 24/7', '5% de descuento con el código R2PROPFIRMSHUB']
        },
        cons: {
            en: ['Max account size $50K', 'Fee equals the max drawdown amount', 'Simulated accounts (no live capital)', '1-Step evaluation not launched yet'],
            ro: ['Cont maxim de $50K', 'Taxa este egală cu drawdown-ul maxim', 'Conturi simulate (fără capital real)', 'Evaluarea 1-Step nu este lansată încă'],
            es: ['Tamaño máximo de cuenta $50K', 'La tarifa es igual al drawdown máximo', 'Cuentas simuladas (sin capital real)', 'Evaluación 1-Step aún no lanzada']
        }
    },
    {
        id: 23,
        slug: 'myfundedperps',
        name: 'MyFundedPerps',
        rating: 4.6,
        verified: true,
        maxDD: '3-6% Static',
        profitSplit: '80-95%',
        price: '$57',
        oldPrice: '$95',
        coupon: 'HGC',
        offer: '40% OFF',
        link: 'https://myfundedperpetuals.com/@HGC',
        logoUrl: '/logos/myfundedperps.png',
        platforms: ['MFP Web Terminal', 'API / MCP'],
        challengeType: '1-Step',
        marketType: 'perpetuals',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: false,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            5000: { price: '$29', oldPrice: '$49' },
            10000: { price: '$57', oldPrice: '$95' },
            25000: { price: '$149', oldPrice: '$249' },
            50000: { price: '$297', oldPrice: '$495' },
        },
        description: {
            en: 'MyFundedPerps is a perpetual-futures prop firm built by the team behind My Funded Futures. Choose a 1-Step evaluation (Select, Signature or Elite) or a Direct funded account, and trade crypto, stock, commodity, index and forex perpetuals on a web terminal with prices from Hyperliquid and Binance. Static drawdown, no minimum trading days, no time limit, no consistency rule and up to 90% profit split (95% on Direct). Use code HGC for 40% OFF.',
            ro: 'MyFundedPerps este o firmă prop pentru perpetual futures construită de echipa din spatele My Funded Futures. Alegi o evaluare 1-Step (Select, Signature sau Elite) sau un cont Direct finanțat și tranzacționezi perpetuals pe crypto, acțiuni, mărfuri, indici și forex într-un terminal web cu prețuri de la Hyperliquid și Binance. Drawdown static, fără zile minime, fără limită de timp, fără regulă de consistență și până la 90% împărțire profit (95% pe Direct). Folosește codul HGC pentru 40% reducere.',
            es: 'MyFundedPerps es una firma prop de futuros perpetuos creada por el equipo de My Funded Futures. Elige una evaluación 1-Step (Select, Signature o Elite) o una cuenta Direct financiada y opera perpetuos de cripto, acciones, materias primas, índices y forex en una terminal web con precios de Hyperliquid y Binance. Drawdown estático, sin días mínimos, sin límite de tiempo, sin regla de consistencia y hasta 90% de división de ganancias (95% en Direct). Usa el código HGC para un 40% de descuento.'
        },
        pros: {
            en: ['40% OFF with code HGC', 'Built by the My Funded Futures team', 'Static drawdown (does not trail)', 'No consistency rule', 'No minimum days or time limit', 'Elite: withdraw anytime', 'Up to 95% split on Direct accounts', 'API / MCP access for algo traders'],
            ro: ['40% reducere cu codul HGC', 'Construită de echipa My Funded Futures', 'Drawdown static (nu urmărește profitul)', 'Fără regulă de consistență', 'Fără zile minime sau limită de timp', 'Elite: retragi oricând', 'Până la 95% split pe conturile Direct', 'Acces API / MCP pentru algo traderi'],
            es: ['40% de descuento con el código HGC', 'Creada por el equipo de My Funded Futures', 'Drawdown estático (no sigue las ganancias)', 'Sin regla de consistencia', 'Sin días mínimos ni límite de tiempo', 'Elite: retira cuando quieras', 'Hasta 95% en cuentas Direct', 'Acceso API / MCP para traders algorítmicos']
        },
        cons: {
            en: ['Simulated trading (real payouts)', '80% default split (90% is a paid add-on)', 'Trading fees + hourly swaps', 'Funded accounts must trade every 7 days'],
            ro: ['Tranzacționare simulată (plăți reale)', 'Split implicit 80% (90% este add-on plătit)', 'Comisioane + swap orar', 'Conturile finanțate trebuie tranzacționate la 7 zile'],
            es: ['Trading simulado (pagos reales)', 'División por defecto 80% (90% es un extra de pago)', 'Comisiones + swaps por hora', 'Las cuentas financiadas deben operar cada 7 días']
        }
    },
    {
        id: 24,
        slug: 'funded-trader-markets',
        name: 'Funded Trader Markets',
        rating: 4.6,
        verified: true,
        maxDD: '6%',
        profitSplit: 'Up to 90%',
        price: '$249',
        oldPrice: '$622',
        coupon: 'No Code (Auto-Applied)',
        offer: 'Up to 75% OFF',
        link: 'https://fundedtradermarkets.com/ref/dihorulcristy',
        logoUrl: '/logos/funded-trader-markets.svg',
        platforms: ['MT5', 'cTrader', 'TradeLocker', 'Match-Trader'],
        challengeType: '1-Step',
        marketType: 'forex',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            5000: { price: '$20', oldPrice: '$80' },
            10000: { price: '$29', oldPrice: '$116' },
            25000: { price: '$59', oldPrice: '$236' },
            50000: { price: '$99', oldPrice: '$480' },
            100000: { price: '$249', oldPrice: '$622' },
            200000: { price: '$439', oldPrice: '$1,096' },
            300000: { price: '$649', oldPrice: '$1,622' },
        },
        description: {
            en: 'Funded Trader Markets (FTM) is a forex prop firm offering 1-Step (Nitro), 2-Step (Plus) and Instant funding programs from $5K up to $300K. Trade forex, commodities, indices and crypto on MT5, cTrader, TradeLocker or Match-Trader with up to 1:100 leverage, swap-free accounts, news trading allowed and no time limits. Payouts are on-demand, paid in crypto or via Rise, with up to 90% profit split. Black Friday: up to 75% OFF, applied automatically at checkout.',
            ro: 'Funded Trader Markets (FTM) este o firmă prop de forex cu programe 1-Step (Nitro), 2-Step (Plus) și Instant, de la $5K până la $300K. Tranzacționezi forex, mărfuri, indici și crypto pe MT5, cTrader, TradeLocker sau Match-Trader, cu levier de până la 1:100, conturi swap-free, știri permise și fără limită de timp. Plățile sunt la cerere, în crypto sau prin Rise, cu până la 90% împărțire profit. Black Friday: până la 75% reducere, aplicată automat la checkout.',
            es: 'Funded Trader Markets (FTM) es una firma prop de forex con programas 1-Step (Nitro), 2-Step (Plus) e Instant desde $5K hasta $300K. Opera forex, materias primas, índices y cripto en MT5, cTrader, TradeLocker o Match-Trader con apalancamiento de hasta 1:100, cuentas swap-free, trading de noticias permitido y sin límite de tiempo. Pagos bajo demanda en cripto o vía Rise, con hasta 90% de división de ganancias. Black Friday: hasta 75% de descuento, aplicado automáticamente al pagar.'
        },
        pros: {
            en: ['Up to 75% OFF (Black Friday, auto-applied)', '1-Step from $20 ($5K)', 'On-demand payouts (crypto or Rise)', 'Up to 90% profit split', 'News trading allowed', 'No time limits, swap-free', 'MT5, cTrader, TradeLocker & Match-Trader'],
            ro: ['Până la 75% reducere (Black Friday, automat)', '1-Step de la $20 ($5K)', 'Plăți la cerere (crypto sau Rise)', 'Până la 90% împărțire profit', 'Tranzacționare pe știri permisă', 'Fără limită de timp, swap-free', 'MT5, cTrader, TradeLocker și Match-Trader'],
            es: ['Hasta 75% de descuento (Black Friday, automático)', '1-Step desde $20 ($5K)', 'Pagos bajo demanda (cripto o Rise)', 'Hasta 90% de división de ganancias', 'Trading de noticias permitido', 'Sin límite de tiempo, swap-free', 'MT5, cTrader, TradeLocker y Match-Trader']
        },
        cons: {
            en: ['Trailing 6% max drawdown on 1-Step Nitro', 'Consistency rule on 1-Step Nitro', 'Split drops to 80% after first $10K profit (Nitro)', 'MT5 & cTrader not available to US residents'],
            ro: ['Drawdown maxim 6% trailing pe 1-Step Nitro', 'Regulă de consistență pe 1-Step Nitro', 'Split-ul scade la 80% după primii $10K profit (Nitro)', 'MT5 și cTrader nu sunt disponibile rezidenților SUA'],
            es: ['Drawdown máximo 6% trailing en 1-Step Nitro', 'Regla de consistencia en 1-Step Nitro', 'La división baja a 80% tras los primeros $10K (Nitro)', 'MT5 y cTrader no disponibles para residentes de EE.UU.']
        }
    },
    {
        id: 25,
        slug: 'funded-trader-markets-perps',
        name: 'FTM Perps',
        rating: 4.7,
        verified: true,
        maxDD: '5% Static',
        profitSplit: '80-90%',
        price: '$79',
        oldPrice: '$158',
        coupon: 'No Code (Auto-Applied)',
        offer: '50% OFF',
        link: 'https://fundedtradermarkets.com/ref/dihorulcristy',
        logoUrl: '/logos/funded-trader-markets.svg',
        platforms: ['FTM Terminal'],
        challengeType: '1-Step',
        marketType: 'perpetuals',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            5000: { price: '$39', oldPrice: '$78' },
            10000: { price: '$79', oldPrice: '$158' },
            20000: { price: '$149', oldPrice: '$298' },
        },
        description: {
            en: 'FTM Perps (FTM ∞) is the perpetuals program from Funded Trader Markets. One-step evaluations from $5K to $20K let you trade 293 crypto, stock, commodity, index and FX perps 24/7 on FTM Terminal, with prices from Hyperliquid, Binance, Bybit and OKX. 10% profit target, 3% daily loss, 5% static max loss, no time limit, no consistency rule, news trading allowed and daily payouts with a split rising from 80% to 90%. 50% OFF the Infinity Plus challenge, applied automatically.',
            ro: 'FTM Perps (FTM ∞) este programul de perpetuals de la Funded Trader Markets. Evaluări într-un singur pas de la $5K la $20K, cu 293 de perps pe crypto, acțiuni, mărfuri, indici și FX, tranzacționate 24/7 pe FTM Terminal, cu prețuri de la Hyperliquid, Binance, Bybit și OKX. Țintă de profit 10%, pierdere zilnică 3%, pierdere maximă statică 5%, fără limită de timp, fără regulă de consistență, știri permise și plăți zilnice, cu split care crește de la 80% la 90%. 50% reducere la challenge-ul Infinity Plus, aplicată automat.',
            es: 'FTM Perps (FTM ∞) es el programa de perpetuos de Funded Trader Markets. Evaluaciones de una fase de $5K a $20K para operar 293 perpetuos de cripto, acciones, materias primas, índices y FX 24/7 en FTM Terminal, con precios de Hyperliquid, Binance, Bybit y OKX. Objetivo de 10%, pérdida diaria de 3%, pérdida máxima estática de 5%, sin límite de tiempo, sin regla de consistencia, trading de noticias permitido y pagos diarios con una división que sube del 80% al 90%. 50% de descuento en el challenge Infinity Plus, aplicado automáticamente.'
        },
        pros: {
            en: ['50% OFF (auto-applied)', 'Daily payouts, weekends included', 'No consistency rule', 'No min. trading days or time limit', 'News trading allowed (CPI, NFP, FOMC)', '293 markets 24/7, up to 50x leverage', 'Static 5% max loss'],
            ro: ['50% reducere (aplicată automat)', 'Plăți zilnice, inclusiv în weekend', 'Fără regulă de consistență', 'Fără zile minime sau limită de timp', 'Știri permise (CPI, NFP, FOMC)', '293 de piețe 24/7, levier până la 50x', 'Pierdere maximă statică 5%'],
            es: ['50% de descuento (automático)', 'Pagos diarios, fines de semana incluidos', 'Sin regla de consistencia', 'Sin días mínimos ni límite de tiempo', 'Trading de noticias permitido (CPI, NFP, FOMC)', '293 mercados 24/7, apalancamiento hasta 50x', 'Pérdida máxima estática del 5%']
        },
        cons: {
            en: ['Max account size $20K', 'Split starts at 80% (90% from 6th payout)', 'Trading commissions on every trade', 'Simulated accounts; API trading not live yet'],
            ro: ['Cont maxim de $20K', 'Split-ul începe de la 80% (90% de la a 6-a plată)', 'Comisioane la fiecare tranzacție', 'Conturi simulate; tranzacționarea prin API nu e activă încă'],
            es: ['Tamaño máximo de cuenta $20K', 'La división empieza en 80% (90% desde el 6.º pago)', 'Comisiones en cada operación', 'Cuentas simuladas; el trading por API aún no está activo']
        }
    },
    {
        id: 28,
        slug: 'breakout',
        name: 'Breakout',
        rating: 4.7,
        verified: true,
        maxDD: '5% Static',
        profitSplit: '80-90%',
        price: '$65',
        oldPrice: '$65',
        coupon: 'No Code (Auto-Applied)',
        offer: '5% OFF (first evaluation)',
        link: 'https://portal.breakoutprop.com/buy-evaluation?ref=C959059',
        logoUrl: '/logos/breakout.svg',
        platforms: ['Breakout Terminal'],
        challengeType: '1-Step',
        marketType: 'perpetuals',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: true,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            5000: { price: '$33', oldPrice: '$33' },
            10000: { price: '$65', oldPrice: '$65' },
            25000: { price: '$150', oldPrice: '$150' },
            50000: { price: '$280', oldPrice: '$280' },
            100000: { price: '$545', oldPrice: '$545' },
            200000: { price: '$1,090', oldPrice: '$1,090' },
        },
        description: {
            en: 'Breakout is a crypto-native prop firm owned by Kraken. You pay a one-time fee for a 1-Step evaluation (Turbo, Pro or Classic) from $5K up to $200K and trade 63 perpetual markets 24/7 (BTC, ETH, SOL, the Nasdaq 100, the S&P 500, gold and oil) with up to 10x leverage on the Breakout terminal. 3% daily loss, 3-6% static max drawdown, 9-12% profit target, no time limit and no minimum trading days. Payouts on demand in USDC from $50, with an 80% split or 90% if you upgrade at checkout. Prices shown are for the 1-Step Pro plan. Our link gives you 5% OFF your first evaluation, applied automatically.',
            ro: 'Breakout este o firmă prop crypto deținută de Kraken. Plătești o singură dată pentru o evaluare 1-Step (Turbo, Pro sau Classic) de la $5K până la $200K și tranzacționezi 63 de piețe perpetuals 24/7 (BTC, ETH, SOL, Nasdaq 100, S&P 500, aur și petrol), cu levier de până la 10x, pe terminalul Breakout. Pierdere zilnică 3%, drawdown maxim static 3-6%, țintă de profit 9-12%, fără limită de timp și fără zile minime. Plăți la cerere în USDC, de la $50, cu split de 80% sau 90% dacă faci upgrade la checkout. Prețurile afișate sunt pentru planul 1-Step Pro. Linkul nostru îți dă 5% reducere la prima evaluare, aplicată automat.',
            es: 'Breakout es una firma prop cripto propiedad de Kraken. Pagas una sola vez por una evaluación 1-Step (Turbo, Pro o Classic) de $5K a $200K y operas 63 mercados perpetuos 24/7 (BTC, ETH, SOL, Nasdaq 100, S&P 500, oro y petróleo) con apalancamiento de hasta 10x en el terminal de Breakout. Pérdida diaria del 3%, drawdown máximo estático del 3-6%, objetivo del 9-12%, sin límite de tiempo ni días mínimos. Pagos bajo demanda en USDC desde $50, con división del 80% o del 90% si la mejoras al pagar. Los precios mostrados son del plan 1-Step Pro. Nuestro enlace te da un 5% de descuento en tu primera evaluación, aplicado automáticamente.'
        },
        pros: {
            en: ['Owned by Kraken', 'One-time fee from $20 (Turbo $5K)', 'On-demand USDC payouts, $50 minimum', 'Static drawdown, no consistency rule', 'No time limit or minimum trading days', '63 markets 24/7: crypto, indices, metals, oil', 'Accounts up to $200K'],
            ro: ['Deținută de Kraken', 'Taxă unică de la $20 (Turbo $5K)', 'Plăți la cerere în USDC, minim $50', 'Drawdown static, fără regulă de consistență', 'Fără limită de timp sau zile minime', '63 de piețe 24/7: crypto, indici, metale, petrol', 'Conturi de până la $200K'],
            es: ['Propiedad de Kraken', 'Pago único desde $20 (Turbo $5K)', 'Pagos bajo demanda en USDC, mínimo $50', 'Drawdown estático, sin regla de consistencia', 'Sin límite de tiempo ni días mínimos', '63 mercados 24/7: cripto, índices, metales, petróleo', 'Cuentas de hasta $200K']
        },
        cons: {
            en: ['Only a 5% discount (first evaluation)', '90% split costs extra at checkout', '3% daily loss on every plan', 'Leverage capped at 10x (2-5x on many altcoins)'],
            ro: ['Doar 5% reducere (prima evaluare)', 'Split-ul de 90% costă în plus la checkout', 'Pierdere zilnică de 3% pe toate planurile', 'Levier maxim 10x (2-5x pe multe altcoin-uri)'],
            es: ['Solo 5% de descuento (primera evaluación)', 'La división del 90% cuesta extra al pagar', 'Pérdida diaria del 3% en todos los planes', 'Apalancamiento máximo 10x (2-5x en muchas altcoins)']
        }
    },
    {
        id: 26,
        slug: 'ftmo-futures',
        name: 'FTMO Futures',
        rating: 4.8,
        verified: true,
        maxDD: 'EOD Trailing',
        profitSplit: '90%',
        price: '$136/mo',
        oldPrice: '$169/mo',
        coupon: 'No Code',
        offer: '20% OFF',
        link: 'https://join.ftmo.com/futures/4354',
        logoUrl: '/logos/ftmo.png',
        platforms: ['Futures platforms'],
        challengeType: '1-Step',
        marketType: 'futures',
        features: {
            instantFunding: false,
            hftAllowed: false,
            newsTrading: true,
            cryptoPayout: false,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 4,
        capitalPricing: {
            50000: { price: '$84/mo', oldPrice: '$119/mo' },
            100000: { price: '$136/mo', oldPrice: '$169/mo' },
            150000: { price: '$207/mo', oldPrice: '$229/mo' },
        },
        description: {
            en: 'FTMO Futures brings the most trusted name in prop trading to futures. Choose a Growth or Pro plan from $50K to $150K, hit the profit target with an end-of-day trailing drawdown (no intraday trailing), and get a Sim-Funded account with a 90% payout ratio, payouts every 4 days, news trading allowed, no activation fee and no consistency rule once funded. Cyber Monday: up to 30% OFF.',
            ro: 'FTMO Futures aduce cel mai de încredere nume din prop trading pe piața futures. Alegi un plan Growth sau Pro de la $50K la $150K, atingi ținta de profit cu drawdown trailing la final de zi (fără trailing intraday) și primești un cont Sim-Funded cu 90% împărțire profit, plăți la fiecare 4 zile, știri permise, fără taxă de activare și fără regulă de consistență pe contul finanțat. Cyber Monday: până la 30% reducere.',
            es: 'FTMO Futures lleva el nombre más confiable del prop trading a los futuros. Elige un plan Growth o Pro de $50K a $150K, alcanza el objetivo de ganancia con drawdown trailing al final del día (sin trailing intradía) y obtén una cuenta Sim-Funded con 90% de división, pagos cada 4 días, trading de noticias permitido, sin tarifa de activación y sin regla de consistencia una vez financiado. Cyber Monday: hasta 30% de descuento.'
        },
        pros: {
            en: ['20% OFF', 'Backed by FTMO ($650M+ paid since 2015)', '90% payout ratio', 'EOD drawdown, no intraday trailing', 'No consistency rule when Sim-Funded', 'Payouts every 4 days', 'No activation fee'],
            ro: ['20% reducere', 'Susținut de FTMO ($650M+ plătiți din 2015)', '90% împărțire profit', 'Drawdown EOD, fără trailing intraday', 'Fără regulă de consistență pe contul finanțat', 'Plăți la fiecare 4 zile', 'Fără taxă de activare'],
            es: ['20% de descuento', 'Respaldado por FTMO ($650M+ pagados desde 2015)', '90% de división de ganancias', 'Drawdown EOD, sin trailing intradía', 'Sin regla de consistencia en Sim-Funded', 'Pagos cada 4 días', 'Sin tarifa de activación']
        },
        cons: {
            en: ['Monthly subscription pricing', '40% consistency rule during evaluation', 'Payout caps per request (Growth from $2,500)', 'Max 3 Sim-Funded accounts'],
            ro: ['Preț pe abonament lunar', 'Regulă de consistență 40% în evaluare', 'Plafon pe fiecare plată (Growth de la $2.500)', 'Maxim 3 conturi Sim-Funded'],
            es: ['Precio por suscripción mensual', 'Regla de consistencia del 40% en la evaluación', 'Límite por solicitud de pago (Growth desde $2,500)', 'Máximo 3 cuentas Sim-Funded']
        }
    },
    {
        id: 27,
        slug: 'straightprop',
        name: 'StraightProp',
        rating: 4.5,
        verified: true,
        maxDD: '6% Static',
        profitSplit: '80-90%',
        price: '$643.30',
        oldPrice: '$919',
        coupon: 'LAUNCH',
        offer: '30% OFF (Launch)',
        link: 'https://straightpropdashboard.propaccount.com/challenges?affiliateId=Hgc',
        logoUrl: '/logos/straightprop.svg',
        platforms: ['DXtrade', 'cTrader', 'Match-Trader', 'PropX'],
        challengeType: '1-Step',
        marketType: 'forex',
        features: {
            instantFunding: true,
            hftAllowed: false,
            newsTrading: false,
            cryptoPayout: false,
            usaAccepted: false,
            noTimeLimit: true,
            weeklyPayouts: true,
        },
        payoutDays: 1,
        capitalPricing: {
            5000: { price: '$41.30', oldPrice: '$59' },
            10000: { price: '$71.40', oldPrice: '$102' },
            15000: { price: '$112', oldPrice: '$160' },
            25000: { price: '$176.40', oldPrice: '$252' },
            50000: { price: '$321.30', oldPrice: '$459' },
            100000: { price: '$643.30', oldPrice: '$919' },
        },
        description: {
            en: 'StraightProp is a forex & CFD prop firm with accounts from $5,000 to $150,000 for a one-time fee. Choose a One Step Assessment (Growth Master with a 10% target and 6% static max loss, Growth Relaxed, Growth Standard, Flex or Daily), a Two Step Assessment or Instant Funding, trade on DXtrade, cTrader, Match-Trader or PropX, and keep up to 90% of your profits. No time limit, no consistency rule on Growth Master and payouts on request. Launch offer: 30% OFF with code LAUNCH.',
            ro: 'StraightProp este o firmă prop de forex și CFD cu conturi de la $5.000 la $150.000, cu taxă unică. Alegi o evaluare One Step (Growth Master cu țintă de 10% și pierdere maximă statică de 6%, Growth Relaxed, Growth Standard, Flex sau Daily), Two Step sau Instant Funding, tranzacționezi pe DXtrade, cTrader, Match-Trader sau PropX și păstrezi până la 90% din profit. Fără limită de timp, fără regulă de consistență pe Growth Master și plăți la cerere. Ofertă de lansare: 30% reducere cu codul LAUNCH.',
            es: 'StraightProp es una firma prop de forex y CFD con cuentas de $5,000 a $150,000 por una tarifa única. Elige una evaluación One Step (Growth Master con objetivo del 10% y pérdida máxima estática del 6%, Growth Relaxed, Growth Standard, Flex o Daily), Two Step o Instant Funding, opera en DXtrade, cTrader, Match-Trader o PropX y quédate hasta el 90% de las ganancias. Sin límite de tiempo, sin regla de consistencia en Growth Master y pagos a solicitud. Oferta de lanzamiento: 30% de descuento con el código LAUNCH.'
        },
        pros: {
            en: ['30% OFF with code LAUNCH', '1-Step from $41.30 ($5K)', 'Static 6% max loss on Growth Master', 'No consistency rule (Growth Master)', 'No time limit, payouts on request', 'Up to 90% profit split', '1-Step, 2-Step & Instant Funding'],
            ro: ['30% reducere cu codul LAUNCH', '1-Step de la $41.30 ($5K)', 'Pierdere maximă statică 6% pe Growth Master', 'Fără regulă de consistență (Growth Master)', 'Fără limită de timp, plăți la cerere', 'Până la 90% împărțire profit', '1-Step, 2-Step și Instant Funding'],
            es: ['30% de descuento con el código LAUNCH', '1-Step desde $41.30 ($5K)', 'Pérdida máxima estática del 6% en Growth Master', 'Sin regla de consistencia (Growth Master)', 'Sin límite de tiempo, pagos a solicitud', 'Hasta 90% de división de ganancias', '1-Step, 2-Step e Instant Funding']
        },
        cons: {
            en: ['New firm (launch phase)', '80% split by default (90% is a paid add-on)', '3% daily loss limit on Growth Master', 'No MT4/MT5'],
            ro: ['Firmă nouă (în faza de lansare)', 'Split implicit 80% (90% este add-on plătit)', 'Limită de pierdere zilnică 3% pe Growth Master', 'Fără MT4/MT5'],
            es: ['Firma nueva (fase de lanzamiento)', 'División por defecto 80% (90% es un extra de pago)', 'Límite de pérdida diaria del 3% en Growth Master', 'Sin MT4/MT5']
        }
    }
];

// Get firm by slug
export function getFirmBySlug(slug: string): PropFirm | undefined {
    return allPropFirms.find(firm => firm.slug === slug);
}

// Get all slugs for static generation
export function getAllFirmSlugs(): string[] {
    return allPropFirms.map(firm => firm.slug);
}

// Page translations
export const pageTranslations = {
    en: {
        review: 'Review',
        discountCode: 'Discount Code',
        pricing: 'Pricing',
        overview: 'Overview',
        keyFeatures: 'Key Features',
        challengeRules: 'Challenge Rules',
        tradingPlatforms: 'Trading Platforms',
        pricingOptions: 'Pricing Options',
        prosAndCons: 'Pros & Cons',
        pros: 'Pros',
        cons: 'Cons',
        getFunded: 'Get Funded Now',
        copyCode: 'Copy Code',
        copied: 'Copied!',
        maxDrawdown: 'Max Drawdown',
        profitSplit: 'Profit Split',
        payoutSpeed: 'Payout Speed',
        days: 'days',
        accountSize: 'Account Size',
        price: 'Price',
        discount: 'Discount',
        backToCompare: 'Back to Compare',
        verified: 'Verified Firm',
        rating: 'Rating',
        challengeType: 'Challenge Type',
        marketType: 'Market',
        usaAccepted: 'USA Accepted',
        noTimeLimit: 'No Time Limit',
        weeklyPayouts: 'Weekly Payouts',
        cryptoPayout: 'Crypto Payout',
        newsTrading: 'News Trading',
        yes: 'Yes',
        no: 'No',
        faqTitle: 'Frequently Asked Questions',
        faq1Q: 'Is this prop firm legitimate?',
        faq1A: 'Yes, this is a verified prop trading firm with a track record of paying traders.',
        faq2Q: 'How long does it take to get funded?',
        faq2A: 'After passing the evaluation phases, you typically get funded within 24-48 hours.',
        faq3Q: 'Can I use the discount code?',
        faq3A: 'Yes, the discount code shown is currently active and will be applied at checkout.',
        ctaTitle: 'Ready to Start Trading?',
        ctaText: 'Join thousands of funded traders. Start your challenge today.',
        relatedFirms: 'Similar Prop Firms'
    },
    ro: {
        review: 'Recenzie',
        discountCode: 'Cod Reducere',
        pricing: 'Prețuri',
        overview: 'Prezentare Generală',
        keyFeatures: 'Caracteristici Cheie',
        challengeRules: 'Reguli Challenge',
        tradingPlatforms: 'Platforme Trading',
        pricingOptions: 'Opțiuni de Prețuri',
        prosAndCons: 'Avantaje și Dezavantaje',
        pros: 'Avantaje',
        cons: 'Dezavantaje',
        getFunded: 'Începe Acum',
        copyCode: 'Copiază Codul',
        copied: 'Copiat!',
        maxDrawdown: 'Drawdown Maxim',
        profitSplit: 'Împărțire Profit',
        payoutSpeed: 'Viteză Plată',
        days: 'zile',
        accountSize: 'Dimensiune Cont',
        price: 'Preț',
        discount: 'Reducere',
        backToCompare: 'Înapoi la Comparație',
        verified: 'Firmă Verificată',
        rating: 'Rating',
        challengeType: 'Tip Challenge',
        marketType: 'Piață',
        usaAccepted: 'SUA Acceptat',
        noTimeLimit: 'Fără Limită Timp',
        weeklyPayouts: 'Plăți Săptămânale',
        cryptoPayout: 'Plată Crypto',
        newsTrading: 'Trading pe Știri',
        yes: 'Da',
        no: 'Nu',
        faqTitle: 'Întrebări Frecvente',
        faq1Q: 'Este această firmă prop legitimă?',
        faq1A: 'Da, aceasta este o firmă prop trading verificată cu un istoric de plată a traderilor.',
        faq2Q: 'Cât durează până sunt finanțat?',
        faq2A: 'După trecerea fazelor de evaluare, ești de obicei finanțat în 24-48 ore.',
        faq3Q: 'Pot folosi codul de reducere?',
        faq3A: 'Da, codul de reducere afișat este activ și va fi aplicat la checkout.',
        ctaTitle: 'Ești Pregătit să Începi?',
        ctaText: 'Alătură-te miilor de traderi finanțați. Începe challenge-ul astăzi.',
        relatedFirms: 'Firme Prop Similare'
    },
    es: {
        review: 'Reseña',
        discountCode: 'Código Descuento',
        pricing: 'Precios',
        overview: 'Descripción General',
        keyFeatures: 'Características Clave',
        challengeRules: 'Reglas del Desafío',
        tradingPlatforms: 'Plataformas de Trading',
        pricingOptions: 'Opciones de Precios',
        prosAndCons: 'Pros y Contras',
        pros: 'Pros',
        cons: 'Contras',
        getFunded: 'Empieza Ahora',
        copyCode: 'Copiar Código',
        copied: '¡Copiado!',
        maxDrawdown: 'Drawdown Máximo',
        profitSplit: 'División de Ganancias',
        payoutSpeed: 'Velocidad de Pago',
        days: 'días',
        accountSize: 'Tamaño de Cuenta',
        price: 'Precio',
        discount: 'Descuento',
        backToCompare: 'Volver a Comparar',
        verified: 'Firma Verificada',
        rating: 'Calificación',
        challengeType: 'Tipo de Desafío',
        marketType: 'Mercado',
        usaAccepted: 'EE.UU. Aceptado',
        noTimeLimit: 'Sin Límite de Tiempo',
        weeklyPayouts: 'Pagos Semanales',
        cryptoPayout: 'Pago Crypto',
        newsTrading: 'Trading en Noticias',
        yes: 'Sí',
        no: 'No',
        faqTitle: 'Preguntas Frecuentes',
        faq1Q: '¿Es legítima esta firma prop?',
        faq1A: 'Sí, esta es una firma de prop trading verificada con un historial de pago a traders.',
        faq2Q: '¿Cuánto tiempo toma estar financiado?',
        faq2A: 'Después de pasar las fases de evaluación, típicamente te financian en 24-48 horas.',
        faq3Q: '¿Puedo usar el código de descuento?',
        faq3A: 'Sí, el código de descuento mostrado está activo y se aplicará al pagar.',
        ctaTitle: '¿Listo para Empezar?',
        ctaText: 'Únete a miles de traders financiados. Comienza tu desafío hoy.',
        relatedFirms: 'Firmas Prop Similares'
    },
    it: {
        review: 'Recensione',
        discountCode: 'Codice Sconto',
        pricing: 'Prezzi',
        overview: 'Panoramica',
        keyFeatures: 'Caratteristiche Principali',
        challengeRules: 'Regole della Sfida',
        tradingPlatforms: 'Piattaforme di Trading',
        pricingOptions: 'Opzioni di Prezzo',
        prosAndCons: 'Pro e Contro',
        pros: 'Pro',
        cons: 'Contro',
        getFunded: 'Inizia Ora',
        copyCode: 'Copia Codice',
        copied: 'Copiato!',
        maxDrawdown: 'Drawdown Massimo',
        profitSplit: 'Divisione Profitti',
        payoutSpeed: 'Velocità di Pagamento',
        days: 'giorni',
        accountSize: 'Dimensione Conto',
        price: 'Prezzo',
        discount: 'Sconto',
        backToCompare: 'Torna al Confronto',
        verified: 'Firma Verificata',
        rating: 'Valutazione',
        challengeType: 'Tipo di Sfida',
        marketType: 'Mercato',
        usaAccepted: 'USA Accettato',
        noTimeLimit: 'Nessun Limite di Tempo',
        weeklyPayouts: 'Pagamenti Settimanali',
        cryptoPayout: 'Pagamento Crypto',
        newsTrading: 'Trading sulle Notizie',
        yes: 'Sì',
        no: 'No',
        faqTitle: 'Domande Frequenti',
        faq1Q: 'Questa prop firm è legittima?',
        faq1A: 'Sì, questa è una firma di prop trading verificata con un track record di pagamenti ai trader.',
        faq2Q: 'Quanto tempo ci vuole per essere finanziati?',
        faq2A: 'Dopo aver superato le fasi di valutazione, in genere vieni finanziato entro 24-48 ore.',
        faq3Q: 'Posso usare il codice sconto?',
        faq3A: 'Sì, il codice sconto mostrato è attualmente attivo e verrà applicato al checkout.',
        ctaTitle: 'Pronto per Iniziare a Fare Trading?',
        ctaText: 'Unisciti a migliaia di trader finanziati. Inizia la tua sfida oggi.',
        relatedFirms: 'Prop Firm Simili'
    }
};
