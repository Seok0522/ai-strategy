import React, { useState } from 'react';
import { 
  Database, Server, Cloud, Bot, Settings, Layers, AppWindow, 
  ArrowRight, ArrowDownUp, Network, ShieldCheck, Cpu,
  BarChart3, Activity, Wrench, CheckCircle2, AlertTriangle, Lightbulb
} from 'lucide-react';

// --- Data Models ---
const detailsData = {
  overview: {
    title: "AI/MLOps 및 통합 데이터 플랫폼 아키텍처",
    type: "overview",
    desc: "제조업(SAP, MES 연동) 환경을 위한 4계층 통합 아키텍처입니다. 좌측 다이어그램의 각 요소를 클릭하여 상세 내용과 관련 엔지니어링 과제를 확인하세요.",
  },
  domain4: {
    title: "Domain 4: Portal & Billing (공유 및 정산 레이어)",
    type: "domain",
    desc: "그룹사 간 Agent 앱을 공유하고, API 사용량을 계량하여 사간 정산을 수행하는 최상위 포털 레이어입니다.",
  },
  gemini: {
    title: "Gemini Enterprise (Agent App Store)",
    type: "component",
    desc: "기존에 구상했던 '사내 AI 포털(App Store)'의 완성형 솔루션입니다.",
    effect: "각 사에서 만든 Custom Agent들을 Agent Gallery에 퍼블리시하여 다른 그룹사에서 원클릭으로 구독/사용할 수 있게 하며, 이 사용량 로그를 SAP PCE로 넘겨 사간 정산에 활용합니다.",
    icon: <AppWindow className="text-purple-600 w-6 h-6" />
  },
  gateway: {
    title: "API Gateway (Apigee / Cloud API GW)",
    type: "component",
    desc: "모든 Agent UI 및 API 통신의 라우팅, OAuth 2.0 인증, API Metering(사용량 계량)을 담당합니다.",
    icon: <Network className="text-purple-600 w-6 h-6" />
  },
  sap4: {
    title: "SAP PCE (GCP) - FI/CO",
    type: "component",
    desc: "내부 거래 및 원가 연계를 위한 시스템입니다. SAP BTP / CPI를 통해 인터페이스를 수행하며 정산 로그를 수신합니다.",
    icon: <Database className="text-purple-600 w-6 h-6" />
  },
  domain3: {
    title: "Domain 3: AI / MLOps Platform (지주사 Hub)",
    type: "domain",
    desc: "AI 에이전트를 개발, 배포, 서빙하는 핵심 MLOps 레이어입니다. 현업 및 IT/데이터 엔지니어를 위한 다양한 Agent가 위치합니다.",
  },
  adk: {
    title: "Agent Development Kit & Vertex AI Agent Engine",
    type: "component",
    desc: "기업 맞춤형 특수 AI 모델(예: 합금철 투입량 최적화 해찾기 모델)을 개발하고 배포하는 환경입니다. Python 프레임워크와 BigQuery Toolset이 내장되어 있습니다.",
    effect: "오픈소스 기반의 ADK를 통해 커스텀 Agent를 개발하고, 이를 Vertex AI Agent Engine(또는 Cloud Run)에 올려 MES(.NET)에서 API로 호출할 수 있게 합니다.",
    challenge: {
      title: "[과제 2] 커스텀 모델 배포 환경 선택",
      issue: "ADK로 개발한 그룹사 고유의 AI 분석모델을 어디에 배포하여 .NET MES와 통신하게 할 것인지 결정해야 합니다.",
      solution: "Agent Engine은 고도화된 모델(메모리/Agent2Agent)에, Cloud Run은 단발성 추론(비용 최적화/Scale-to-Zero) 모델에 배포하는 이원화 전략을 수립합니다."
    },
    icon: <Settings className="text-blue-600 w-6 h-6" />
  },
  canvas: {
    title: "Conversational Analytics Agents (BigQuery Data Canvas)",
    type: "component",
    desc: "현업 부서(Business Users, Data Analysts)를 위한 통합 분석 허브로, 기존 대시보드 툴을 완벽히 대체합니다.",
    effect: "현업이 자연어로 질의하면(NL2SQL) 즉시 SQL로 변환하여 실행하고 시각화해 줍니다. (예: 'A공정 온도 데이터와 B공정 불량률 관계 차트 그려줘')",
    challenge: {
      title: "[과제 1] 환각 방지를 위한 'Business Context Layer' 주입",
      issue: "세아그룹 특유의 도메인 지식('합금철', '출강온도' 등)이 없으면 엉뚱한 SQL을 생성합니다.",
      solution: "Data Governance Agent와 Dataplex를 활용해 LLM에게 명확한 지침, 자주 쓰는 현장 SQL 예시, 테이블 간 ERD 관계를 사전 주입하는 정책을 수립해야 합니다."
    },
    icon: <BarChart3 className="text-blue-600 w-6 h-6" />
  },
  ds_de_agent: {
    title: "Data Science & Engineering Agent",
    type: "component",
    desc: "IT 및 데이터 엔지니어를 위한 AI 어시스턴트입니다.",
    effect: "DE Agent는 BigQuery 내 데이터 클렌징/변환 파이프라인 생성 및 트러블슈팅을 돕고, DS Agent는 파이썬 코드 작성(EDA, 모델 평가)을 돕습니다.",
    icon: <Bot className="text-blue-600 w-6 h-6" />
  },
  domain2: {
    title: "Domain 2: Data Fabric & Context (통합 데이터 레이어 - GCP)",
    type: "domain",
    desc: "온프레미스의 원천 데이터를 수집하고, 메타데이터화하여 AI/분석에 활용될 수 있도록 통합하는 저장소입니다.",
  },
  gov_agent: {
    title: "Data Governance Agent (GCP Dataplex 연동)",
    type: "component",
    desc: "데이터 포지와 MES에서 넘어온 알 수 없는 원천 데이터를 스캔하여 메타데이터와 Data Profile을 자동 생성합니다.",
    effect: "기존 IT 담당자의 수작업 한글 매핑(Cold Start) 문제를 AI가 해결하여 즉각적인 카탈로그 구축이 가능합니다.",
    challenge: {
      title: "[과제 1] 환각 방지를 위한 'Business Context Layer' 주입",
      issue: "LLM이 도메인 특화 용어를 이해할 수 있도록 의미 계층(Semantic Layer)이 필요합니다.",
      solution: "이 Agent를 통해 구축된 메타데이터와 ERD를 Data Canvas(LLM)에 사전 주입(Context)합니다."
    },
    icon: <ShieldCheck className="text-emerald-600 w-6 h-6" />
  },
  bigquery: {
    title: "BigQuery (Enterprise Data Warehouse / ODS)",
    type: "component",
    desc: "SAP ODS, MES ODS, L1/L2 ODS 데이터를 통합 저장하는 클라우드 데이터 웨어하우스입니다.",
    challenge: {
      title: "[과제 3] ODS(BigQuery)를 향한 온프레미스 무부하 데이터 통합",
      issue: "가상화 엔진(Trino) 없이 BigQuery를 메인으로 쓰려면 지연과 부하 없는 데이터 적재가 필수적입니다.",
      solution: "MES는 GCP Datastream(CDC)로 실시간 복제하고, Dataforge(L1/L2)는 야간 배치 및 주요 센서 데이터의 Pub/Sub 스트리밍을 결합한 하이브리드 파이프라인을 구축합니다."
    },
    icon: <Cloud className="text-emerald-600 w-6 h-6" />
  },
  domain1: {
    title: "Domain 1: On-Premise Prod (생산/운영계)",
    type: "domain",
    desc: "실제 공장의 생산 설비 및 운영 시스템이 위치한 온프레미스 환경입니다.",
  },
  onprem: {
    title: "On-Premise Systems (SAP, MES, Dataforge)",
    type: "component",
    desc: "SAP PCE(Active Node), MES(.NET 기반), Dataforge(데이터 포지) 및 L1/L2 설비(PLC/IoT)로 구성됩니다.",
    challenge: {
      title: "[과제 3] ODS(BigQuery)를 향한 온프레미스 무부하 데이터 통합",
      issue: "운영계 시스템의 부하를 주지 않고 방대한 생산/설비 데이터를 클라우드로 어떻게 올릴 것인가?",
      solution: "CDC 복제 및 엣지에서의 1차 전처리(압축/요약) 후 배치/스트리밍 적재를 혼용합니다."
    },
    icon: <Server className="text-orange-600 w-6 h-6" />
  }
};

export default function App() {
  const [activeId, setActiveId] = useState('overview');
  const activeData = detailsData[activeId] || detailsData.overview;

  const Card = ({ id, title, subtitle, icon, customColor, className = '' }) => (
    <div 
      onClick={(e) => { e.stopPropagation(); setActiveId(id); }}
      className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-center bg-white shadow-sm hover:shadow-md
        ${activeId === id ? 'ring-2 ring-offset-2 ring-blue-500 border-transparent scale-105' : customColor} ${className}`}
    >
      <div className="mb-2">{icon}</div>
      <h3 className="font-semibold text-sm text-gray-800">{title}</h3>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-gray-800 flex flex-col lg:flex-row gap-6">
      
      {/* Left Column: Interactive Diagram */}
      <div className="flex-1 w-full lg:w-2/3 flex flex-col gap-2" onClick={() => setActiveId('overview')}>
        
        {/* Domain 4 */}
        <div 
          className="p-4 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer relative"
          onClick={(e) => { e.stopPropagation(); setActiveId('domain4'); }}
        >
          <div className="absolute top-2 left-3 text-xs font-bold text-purple-700 tracking-wider">DOMAIN 4</div>
          <h2 className="text-center font-bold text-lg text-purple-900 mb-4 mt-2">Portal & Billing (공유 및 정산 레이어)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card id="gemini" title="Gemini Enterprise" subtitle="(Agent App Store)" customColor="border-purple-300 hover:border-purple-500" icon={<AppWindow className="text-purple-600" />} />
            <div className="flex items-center justify-center space-x-2">
              <ArrowRight className="hidden md:block text-purple-400" />
              <Card id="gateway" title="API Gateway" subtitle="(Apigee / Cloud API GW)" customColor="border-purple-300 hover:border-purple-500 w-full" icon={<Network className="text-purple-600" />} />
              <ArrowRight className="hidden md:block text-purple-400" />
            </div>
            <Card id="sap4" title="SAP PCE (GCP)" subtitle="(FI/CO: 내부 거래/원가)" customColor="border-purple-300 hover:border-purple-500" icon={<Database className="text-purple-600" />} />
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-around py-1 text-slate-400 text-xs font-medium">
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>Agent UI / API</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>추론 API 호출</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>정산 로그</span></div>
        </div>

        {/* Domain 3 */}
        <div 
          className="p-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer relative"
          onClick={(e) => { e.stopPropagation(); setActiveId('domain3'); }}
        >
          <div className="absolute top-2 left-3 text-xs font-bold text-blue-700 tracking-wider">DOMAIN 3</div>
          <h2 className="text-center font-bold text-lg text-blue-900 mb-4 mt-2">AI / MLOps Platform (지주사 Hub)</h2>
          
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card id="adk" title="Agent Development Kit" subtitle="(ADK & Blueprint)" customColor="border-blue-300 hover:border-blue-500" icon={<Wrench className="text-blue-600" />} />
              <div className="flex flex-col justify-center items-center">
                <div className="hidden md:flex w-full items-center justify-center">
                   <ArrowRight className="text-blue-400 mr-2" />
                   <div className="text-xs bg-white px-2 py-1 rounded border border-blue-200">CI/CD Pipeline</div>
                   <ArrowRight className="text-blue-400 ml-2" />
                </div>
              </div>
              <Card id="adk" title="Vertex AI Agent Engine" subtitle="(Runtime & Cloud Run)" customColor="border-blue-300 hover:border-blue-500" icon={<Activity className="text-blue-600" />} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-blue-200 pt-4">
              <Card id="ds_de_agent" title="Data Science Agent" subtitle="(Colab Notebooks)" customColor="border-blue-300 hover:border-blue-500" icon={<Cpu className="text-blue-600" />} />
              <Card id="ds_de_agent" title="Data Engineering Agent" subtitle="(AI-powered Pipelines)" customColor="border-blue-300 hover:border-blue-500" icon={<Bot className="text-blue-600" />} />
              <Card id="canvas" title="Conversational Analytics" subtitle="(BigQuery Data Canvas)" customColor="border-blue-400 border-2 hover:border-blue-600 shadow-sm" icon={<BarChart3 className="text-blue-600" />} />
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-around py-1 text-slate-400 text-xs font-medium">
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>학습/개발</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>파이프라인 생성</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1 text-blue-600 font-bold" /><span className="text-blue-600 font-bold">자연어 ➔ SQL 실행</span></div>
        </div>

        {/* Domain 2 */}
        <div 
          className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer relative"
          onClick={(e) => { e.stopPropagation(); setActiveId('domain2'); }}
        >
          <div className="absolute top-2 left-3 text-xs font-bold text-emerald-700 tracking-wider">DOMAIN 2</div>
          <h2 className="text-center font-bold text-lg text-emerald-900 mb-4 mt-2">Data Fabric & Context (통합 데이터 레이어)</h2>
          
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center gap-4">
               <Card id="bigquery" title="Feature Store" subtitle="(표준 입력 변수)" customColor="border-emerald-300 hover:border-emerald-500 w-1/3" icon={<Layers className="text-emerald-600" />} />
               <div className="flex-1 border-t-2 border-dashed border-emerald-300"></div>
               <Card id="gov_agent" title="Data Governance Agent" subtitle="(메타데이터/Profile 자동생성)" customColor="border-emerald-400 border-2 hover:border-emerald-600 w-1/3" icon={<ShieldCheck className="text-emerald-600" />} />
            </div>
            
            <div 
              className={`p-4 rounded-lg border-2 cursor-pointer bg-white transition-all ${activeId === 'bigquery' ? 'ring-2 ring-offset-2 ring-blue-500 border-transparent scale-[1.02]' : 'border-emerald-300 hover:border-emerald-500 hover:shadow-md'}`}
              onClick={(e) => { e.stopPropagation(); setActiveId('bigquery'); }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Cloud className="text-emerald-600 w-6 h-6" />
                <h3 className="font-bold text-gray-800">BigQuery (Enterprise Data Warehouse / ODS)</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-emerald-50 p-2 rounded text-center text-sm border border-emerald-200">SAP ODS (SLT 복제)</div>
                <div className="bg-emerald-50 p-2 rounded text-center text-sm border border-emerald-200">MES ODS (CDC 복제)</div>
                <div className="bg-emerald-50 p-2 rounded text-center text-sm border border-emerald-200">L1/L2 ODS (데이터 포지 적재)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-around py-1 text-slate-400 text-xs font-medium">
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>SAP SLT / API</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>GCP Datastream (CDC)</span></div>
          <div className="flex flex-col items-center"><ArrowDownUp className="w-5 h-5 mb-1" /><span>ETL / Batch 적재</span></div>
        </div>

        {/* Domain 1 */}
        <div 
          className="p-4 rounded-xl border border-orange-200 bg-orange-50 hover:bg-orange-100 transition-colors cursor-pointer relative"
          onClick={(e) => { e.stopPropagation(); setActiveId('domain1'); }}
        >
          <div className="absolute top-2 left-3 text-xs font-bold text-orange-700 tracking-wider">DOMAIN 1</div>
          <h2 className="text-center font-bold text-lg text-orange-900 mb-4 mt-2">On-Premise Prod (생산/운영계)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card id="onprem" title="SAP PCE" subtitle="(Active Node)" customColor="border-orange-300 hover:border-orange-500" icon={<Server className="text-orange-600" />} />
            <Card id="onprem" title="MES" subtitle="(.NET / DB)" customColor="border-orange-300 hover:border-orange-500" icon={<Server className="text-orange-600" />} />
            <div className="flex flex-col gap-2">
              <Card id="onprem" title="Dataforge" subtitle="(데이터 포지)" customColor="border-orange-300 hover:border-orange-500" icon={<Server className="text-orange-600" />} />
              <div className="flex justify-center"><ArrowDownUp className="text-orange-400 w-4 h-4" /></div>
              <Card id="onprem" title="L1/L2 Equipment" subtitle="(PLC/IoT)" customColor="border-orange-300 hover:border-orange-500" icon={<Settings className="text-orange-600" />} />
            </div>
          </div>
        </div>

      </div>

      {/* Right Column: Details Panel */}
      <div className="flex-1 w-full lg:w-1/3 lg:sticky lg:top-8 h-fit">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 flex flex-col gap-6">
          
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3 mb-2">
              {activeData.icon || <Lightbulb className="text-amber-500 w-8 h-8" />}
              <h2 className="text-xl font-bold text-slate-800 leading-tight">
                {activeData.title}
              </h2>
            </div>
            {activeData.type === 'domain' && (
              <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded mb-3">
                레이어 요약
              </span>
            )}
            {activeData.type === 'component' && (
              <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
                핵심 컴포넌트
              </span>
            )}
            <p className="text-slate-600 text-sm leading-relaxed">
              {activeData.desc}
            </p>
          </div>

          {activeData.effect && (
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100">
              <div className="flex items-center gap-2 mb-2 text-emerald-800 font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <h3>주요 효과 및 역할</h3>
              </div>
              <p className="text-sm text-emerald-700 leading-relaxed">
                {activeData.effect}
              </p>
            </div>
          )}

          {activeData.challenge && (
            <div className="bg-red-50 rounded-lg p-4 border border-red-100">
              <div className="flex items-center gap-2 mb-3 text-red-800 font-bold">
                <AlertTriangle className="w-5 h-5" />
                <h3>엔지니어링 과제 및 해결책</h3>
              </div>
              <div className="mb-3">
                <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-1">{activeData.challenge.title}</h4>
                <p className="text-sm text-red-900 font-medium bg-red-100/50 p-2 rounded">
                  <span className="font-bold mr-1">이슈:</span>
                  {activeData.challenge.issue}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-700 bg-white p-3 rounded border border-red-100 shadow-sm leading-relaxed">
                  <span className="font-bold text-blue-700 block mb-1">해결책:</span>
                  {activeData.challenge.solution}
                </p>
              </div>
            </div>
          )}

          {activeId === 'overview' && (
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-purple-50 p-3 rounded border border-purple-100 text-center">
                <span className="block text-xl mb-1">🤝</span>
                <span className="text-xs font-bold text-purple-800">Domain 4</span>
                <span className="block text-xs text-purple-600">포털 & 정산</span>
              </div>
              <div className="bg-blue-50 p-3 rounded border border-blue-100 text-center">
                <span className="block text-xl mb-1">🧠</span>
                <span className="text-xs font-bold text-blue-800">Domain 3</span>
                <span className="block text-xs text-blue-600">AI / MLOps Hub</span>
              </div>
              <div className="bg-emerald-50 p-3 rounded border border-emerald-100 text-center">
                <span className="block text-xl mb-1">☁️</span>
                <span className="text-xs font-bold text-emerald-800">Domain 2</span>
                <span className="block text-xs text-emerald-600">통합 데이터 (GCP)</span>
              </div>
              <div className="bg-orange-50 p-3 rounded border border-orange-100 text-center">
                <span className="block text-xl mb-1">🏭</span>
                <span className="text-xs font-bold text-orange-800">Domain 1</span>
                <span className="block text-xs text-orange-600">온프레미스 (공장)</span>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}