import React from 'react'

export default function Solution() {
  return (
    <section className="w-full my-12 px-6" id='solutions'>
      <div className="w-full p-8 md:p-12 bg-white dark:bg-slate-800">
        <h2 className="text-2xl md:text-3xl font-semibold text-indigo-700 dark:text-indigo-300">
          What We Help With
        </h2>
        <p className="mt-3 text-slate-700 dark:text-slate-300">
          Whether you’re buying your first home or building a portfolio, your lending is designed
          with future decisions in mind.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500">
            <h3 className="font-medium text-slate-900 dark:text-slate-100">First Home Buyers</h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Guidance and lending solutions tailored for first-time buyers.</p>
          </div>

          <div className="p-4 rounded-lg bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500">
            <h3 className="font-medium text-slate-900 dark:text-slate-100">Home Upgrades</h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Flexible lending for renovations and value-adding improvements.</p>
          </div>

          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500">
            <h3 className="font-medium text-slate-900 dark:text-slate-100">Refinancing &amp; LMI Removal</h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Options to refinance and reduce or remove LMI where eligible.</p>
          </div>

          <div className="p-4 rounded-lg bg-cyan-50 dark:bg-cyan-900/20 border-l-4 border-cyan-500">
            <h3 className="font-medium text-slate-900 dark:text-slate-100">Investment Property Lending</h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Solutions built for portfolio growth and tax-aware structuring.</p>
          </div>

          <div className="sm:col-span-2 p-4 rounded-lg bg-sky-50 dark:bg-sky-900/20 border-l-4 border-indigo-500">
            <h3 className="font-medium text-slate-900 dark:text-slate-100">Complex Income &amp; Structures</h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Expert assessment for non-standard incomes and ownership structures.</p>
          </div>
        </div>

        <hr className="my-7 border-slate-200 dark:border-slate-700" />

        <h2 className="text-xl font-semibold text-indigo-700 dark:text-indigo-300">Professional Lending Benefits</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Depending on profession and profile, eligible clients may access:</p>

        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 list-none">
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Higher borrowing capacity</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Reduced or waived LMI</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Preferential interest rates</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Flexible income recognition</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Multiple offset accounts</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-block mt-1 w-2 h-2 rounded-full bg-teal-500" />
            <span className="text-sm text-slate-700 dark:text-slate-200">Smarter ownership structures</span>
          </li>
        </ul>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Eligibility and outcomes depend on lender policy and individual assessment.</p>
      </div>
    </section>
  )
}
