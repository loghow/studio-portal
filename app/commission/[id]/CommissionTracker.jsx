'use client'

const STAGES = [
  { key: 'Consultation',      label: 'Consultation' },
  { key: 'Design Approved',   label: 'Design Approved' },
  { key: 'Payment 1',         label: 'Deposit Received' },
  { key: 'Clay Formed',       label: 'Clay Formed' },
  { key: 'Trimmed & Drying',  label: 'Trimmed & Drying' },
  { key: 'Bisque Fired',      label: 'Bisque Fired' },
  { key: 'Glaze Fired',       label: 'Glaze Fired' },
  { key: 'Complete',          label: 'Complete' },
  { key: 'Payment 2',         label: 'Final Payment Received' },
  { key: 'Shipped/Delivered', label: 'Shipped/Delivered 🎉' },
]

export default function CommissionTracker({ commission }) {
  const fields = commission.fields
  const currentStageKey = fields['Stage']
  const currentStageIndex = STAGES.findIndex(s => s.key === currentStageKey)

  const photos = fields['Photos'] || []
  const notes = fields['Notes'] || ''
  const lastUpdated = fields['Stage Updated']
  const dueDate = fields['Due Date']

  const progressPercent = (currentStageIndex / (STAGES.length - 1)) * 100

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <img src="/portal_header.png" alt="Commission Portal" className="h-6 md:h-12 w-auto mb-3" />
            <h1 className="text-3xl font-semibold text-stone-800">{fields['Commission Name']}</h1>
            <p className="text-stone-500 mt-1">for {fields['Client Name']}</p>
            {lastUpdated && (
              <p className="text-xs text-stone-400 mt-2">
                Last updated:{' '}
                {new Date(lastUpdated).toLocaleDateString('en-GB', {
                  day: 'numeric', month: 'long', year: 'numeric',
                })}
              </p>
            )}
        </div>
          <img src="/logo.png" alt="Studio logo" className="h-12 w-auto" />
        </div>

        {/* Progress Bar */}
        <div className="mb-8 px-3 pt-8">
          <div className="relative flex items-center justify-between">
            {/* Gray background line */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-stone-200 z-0" />
            {/* Blue progress line */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 z-0 transition-all duration-500"
              style={{ width: `${progressPercent}%`, backgroundColor: '#2740CC' }}
            />
            {/* Dots */}
            {STAGES.map((stage, index) => {
              const isComplete = index < currentStageIndex
              const isCurrent = index === currentStageIndex
              const isLast = index === STAGES.length - 1

              return (
                <div key={stage.key} className="relative z-10 flex flex-col items-center">
                  {/* Due date above final dot */}
                  {isLast && (
                    <div className="absolute -top-6 right-0 text-xs text-stone-400 whitespace-nowrap">
                      {dueDate
                        ? `Due ${new Date(dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                        : ''}
                    </div>
                  )}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold border-2 ${
                      isComplete
                        ? 'bg-stone-800 border-stone-800 text-white'
                        : isCurrent
                        ? 'bg-amber-100 border-amber-400 text-amber-800'
                        : 'bg-stone-50 border-stone-300 text-stone-300'
                    }`}
                  >
                    {index + 1}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stage List — display only, no clicking */}
        <div className="flex flex-col gap-1 mb-8">
          {STAGES.map((stage, index) => {
            const isComplete = index < currentStageIndex
            const isCurrent = index === currentStageIndex

            return (
              <div
                key={stage.key}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg ${
                  isComplete
                    ? 'bg-stone-200 text-stone-600'
                    : isCurrent
                    ? 'bg-amber-50 text-amber-900 border border-amber-300'
                    : 'bg-white text-stone-300 border border-stone-100'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                    isComplete
                      ? 'bg-stone-500 text-white'
                      : isCurrent
                      ? 'bg-amber-400 text-white'
                      : 'bg-stone-100 text-stone-300'
                  }`}
                >
                  {isComplete ? '✓' : index + 1}
                </span>
                <span className="text-xs font-medium">{stage.label}</span>
                {isCurrent && (
                  <span className="ml-auto text-xs text-amber-600 font-medium">Current</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Detail Panel — always shows current stage */}
        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <h2 className="text-lg font-semibold text-stone-700">
            {STAGES[currentStageIndex].label}
          </h2>
          <p className="text-xs text-stone-400 mt-1 mb-5">● In progress</p>

          {notes ? (
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Notes from the studio</p>
              <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-wrap">{notes}</p>
            </div>
          ) : null}

          {photos.length > 0 ? (
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">Photos</p>
              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo, i) => (
                  <a key={i} href={photo.url} target="_blank" rel="noopener noreferrer">
                    <img
                      src={photo.thumbnails?.large?.url || photo.url}
                      alt={photo.filename}
                      className="rounded-lg w-full object-cover aspect-square hover:opacity-90 transition-opacity"
                    />
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          {!notes && photos.length === 0 && (
            <p className="text-stone-300 text-sm italic">No notes or photos added yet.</p>
          )}
        </div>

        <p className="text-center text-xs text-stone-300 mt-8">
          Questions? Email info@loganforms.com! 
        </p>
      </div>
    </div>
  )
}