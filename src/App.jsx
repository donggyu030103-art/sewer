import { useMemo, useState } from 'react'
import Header from './components/Header'
import KpiBar from './components/KpiBar'
import MapView from './components/MapView'
import MapLegend from './components/MapLegend'
import PriorityList from './components/PriorityList'
import AlertsFeed from './components/AlertsFeed'
import DetailPanel from './components/DetailPanel'
import { pipes, pipesById, computeKpi } from './data/mockData'

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [selectedPipeId, setSelectedPipeId] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  const kpi = useMemo(() => computeKpi(), [])
  const selectedPipe = selectedPipeId ? pipesById[selectedPipeId] : null

  const handleSelect = (id, tab) => {
    setSelectedPipeId(id)
    if (tab) {
      setActiveTab(tab)
    } else {
      const pipe = pipesById[id]
      setActiveTab(pipe?.status === 'danger' ? 'live' : 'overview')
    }
  }

  return (
    <div className="min-h-screen pb-8">
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        statusFilter={statusFilter}
        onFilter={setStatusFilter}
        showHeatmap={showHeatmap}
        onToggleHeatmap={setShowHeatmap}
      />

      <main className="mx-auto max-w-[1600px] px-6 pt-5 space-y-4">
        <KpiBar kpi={kpi} statusFilter={statusFilter} onFilter={setStatusFilter} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="glass-card overflow-hidden">
              <div className="h-[520px]">
                <MapView
                  pipes={pipes}
                  statusFilter={statusFilter}
                  searchQuery={searchQuery}
                  selectedPipeId={selectedPipeId}
                  onSelect={handleSelect}
                  showHeatmap={showHeatmap}
                />
              </div>
              <MapLegend />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[320px]">
              <PriorityList pipes={pipes} selectedPipeId={selectedPipeId} onSelect={handleSelect} />
              <AlertsFeed onSelect={handleSelect} />
            </div>
          </div>

          <div className="xl:col-span-4">
            <div className="glass-card h-[calc(520px_+_320px_+_16px)] sticky top-[76px]">
              <DetailPanel
                pipe={selectedPipe}
                pipes={pipes}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onSelect={handleSelect}
              />
            </div>
          </div>
        </div>

        <footer className="text-center text-[10.5px] text-white/25 pt-2">
          부울경 캡스톤 디자인 프로젝트 · 사상~하단선 1공구 AI 스마트 하수관로 관제 시스템 프로토타입 (사상역~민창철강 구간) — 표시된 모든 데이터는 시연용 가상 데이터입니다.
        </footer>
      </main>
    </div>
  )
}
