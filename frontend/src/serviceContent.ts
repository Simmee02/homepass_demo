export const service = {
  name: '홈패스(HomePass)',
  url: 'https://homepassdemo.vercel.app/',
  description: '홈패스는 예비부부가 소득과 보유 자금을 바탕으로 전세·월세·매매 주거 예산을 비교하는 데모 서비스입니다.',
};

export const faqs = [
  { question: '전세·월세·매매를 어떻게 비교하나요?', answer: '후보 지역의 가격을 기준으로 전세와 매매는 예상 대출, 보유 자금, 부족한 금액을 나누어 보여줘요. 월세는 보증금과 월 임대료를 함께 확인해요. 예시 가격을 포함하므로 실제 매물 견적과는 달라요.' },
  { question: '대출 한도는 실제 승인 금액인가요?', answer: '아니에요. 소득·보유 자금·혼인 및 무주택 조건과 저장된 상품 규칙으로 계산한 예상치예요. 일부 상품 기준은 검증이 끝나지 않았어요. 최신 자격·금리·한도와 최종 심사는 취급 기관에서 확인해야 해요.' },
  { question: 'AI가 대출 금액을 계산하나요?', answer: '금액과 자격 판정은 규칙 기반 계산 코드가 처리해요. AI 설명은 계산 결과를 문장으로 풀어주는 역할이에요. AI 연결이 없거나 실패하면 준비된 설명 문장을 사용해요.' },
  { question: '어떤 점을 주의해서 이용해야 하나요?', answer: '주거비에는 예시 데이터가 포함되고, 통근 시간은 외부 연결 상태에 따라 추정값일 수 있어요. 데모의 서버 연결 상태에 따라 결과 조회가 실패할 수 있어요. 실제 계약이나 대출 신청 전에 해당 기관의 최신 정보를 확인해 주세요.' },
];

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebApplication', '@id': service.url + '#app', name: service.name, url: service.url,
      description: service.description, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'ko' },
    { '@type': 'FAQPage', '@id': service.url + '#faq', mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })) },
  ],
};
