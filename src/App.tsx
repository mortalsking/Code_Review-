import { useState } from 'react'
import ReviewHeader from './components/ReviewHeader'
import CodeWorkspace from './components/CodeWorkspace'
import GrowthHub from './components/GrowthHub'
import type { ReviewItem } from './types'
import './App.css'

function App() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <ReviewHeader />
      <main className="flex-1 overflow-y-auto">
        <CodeWorkspace onReviewsUpdate={setReviews} />
        <GrowthHub reviews={reviews} />
      </main>
      
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px]" />
      </div>
    </div>
  )
}

export default App
