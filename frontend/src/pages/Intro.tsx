import { Link } from 'react-router-dom';
import { service, faqs } from '../serviceContent';
import { Mascot } from '../components/ui';

export default function Intro() {
  return (
    <main id="top">
    <div className="app" style={{ background: 'var(--main)', color: '#fff' }}>
      <div style={{ padding: '72px 28px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h1 style={{ margin: 0, fontSize: 28, lineHeight: 1.35, fontWeight: 800, letterSpacing: -0.8 }}>홈패스와 함께,<br />우리 집 예산은 어디까지?</h1>
        <span style={{ alignSelf: 'flex-start', marginTop: 14, background: 'rgba(255,255,255,.18)', borderRadius: 999, padding: '6px 12px', fontSize: 13 }}>약 2분 · 3단계 질문</span>
        <div style={{ display: 'flex', justifyContent: 'center', margin: '48px 0 32px' }}><Mascot pose="hello" size={200} /></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ background: 'rgba(255,255,255,.16)', borderRadius: 8, padding: '12px 14px', fontSize: 14 }}>안녕하세요, 홈패스예요!</div>
          <div style={{ background: 'rgba(255,255,255,.16)', borderRadius: 8, padding: '12px 14px', fontSize: 14, lineHeight: 1.5 }}>두 분이 모은 돈으로 갈 수 있는 집을 같이 찾아볼게요.</div>
        </div>
      </div>
      <div className="cta"><Link className="btn" style={{ background: '#fff', color: 'var(--main-text)' }} to="/when">시작하기</Link><a className="intro-about-link" href="#about">서비스 소개와 이용 안내</a></div>
    </div>
    <section className="service-info" id="about" aria-labelledby="about-title">
      <h2 id="about-title">두 사람의 주거 예산을 함께 살펴봐요</h2>
      <p>{service.description}</p>
      <p>집을 고르기 전에 필요한 돈과 준비할 돈을 나누어 살펴볼 수 있어요. 대출 승인이나 부동산 중개를 대신하는 서비스는 아니에요.</p>
      <h2>어떻게 이용하나요?</h2>
      <ol>
        <li>결혼 일정과 함께 살기 시작할 시기를 골라요.</li>
        <li>두 사람의 직장 위치와 희망 통근 조건을 입력해요.</li>
        <li>각자의 연소득, 모아둔 주거 자금과 기존 대출 상환액을 입력해요.</li>
        <li>후보 지역에서 전세·월세·매매 예산을 비교하고, 대출 조건과 자금 구성을 확인해요.</li>
      </ol>
      <h2>주거 예산에서 무엇을 확인하나요?</h2>
      <p>전세와 매매는 저장된 상품 규칙에 따라 예상 대출 한도를 계산하고, 지금 있는 돈을 합쳐 부족한 금액을 보여줘요. 입주까지 필요한 월 마련액도 확인할 수 있어요. 월세는 보증금 마련에 필요한 돈과 매달 부담할 임대료를 따로 살펴봐요.</p>
      <h2 id="faq">자주 묻는 질문</h2>
      {faqs.map(({ question, answer }) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
      <p className="service-note">데모 안내 · 데이터와 계산 결과는 참고용이에요. 실제 자격과 조건은 해당 상품의 공식 안내를 확인해 주세요.</p>
      <a href="#top">처음으로 돌아가기</a>
    </section>
    </main>
  );
}
