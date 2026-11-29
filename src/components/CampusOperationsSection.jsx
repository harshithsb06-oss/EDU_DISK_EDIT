import { Icon } from './Icon'
import { useTranslation } from '../context/LanguageContext'

function DieselLogPreview({ t }) {
  const cols = {
    title: t('additionalServices.transportPreview.title', 'Diesel Log'),
    date: t('additionalServices.transportPreview.colDate', 'Date'),
    bus: t('additionalServices.transportPreview.colBus', 'Bus ID'),
    litres: t('additionalServices.transportPreview.colLitres', 'Litres'),
  }
  const rows = [
    {
      date: t('additionalServices.transportPreview.row1Date', '12 Oct'),
      bus: t('additionalServices.transportPreview.row1Bus', 'BUS-02'),
      litres: t('additionalServices.transportPreview.row1Litres', '42 L'),
    },
    {
      date: t('additionalServices.transportPreview.row2Date', '14 Oct'),
      bus: t('additionalServices.transportPreview.row2Bus', 'BUS-05'),
      litres: t('additionalServices.transportPreview.row2Litres', '38 L'),
    },
  ]

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-orange-200/80 dark:border-amber-800/50 p-4 shadow-2xs">
      <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800">
        <Icon name="local_gas_station" className="text-[17px] text-orange-600 dark:text-amber-300" />
        <span className="font-[Plus_Jakarta_Sans] text-[13px] font-bold text-slate-900 dark:text-white">
          {cols.title}
        </span>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="py-1.5 pr-2">{cols.date}</th>
            <th className="py-1.5 px-2">{cols.bus}</th>
            <th className="py-1.5 pl-2 text-right">{cols.litres}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[12.5px] font-semibold text-slate-800 dark:text-slate-200">
          {rows.map((row) => (
            <tr key={`${row.date}-${row.bus}`}>
              <td className="py-2 pr-2 text-slate-600 dark:text-slate-300">{row.date}</td>
              <td className="py-2 px-2 text-slate-900 dark:text-white">{row.bus}</td>
              <td className="py-2 pl-2 text-right font-bold text-orange-700 dark:text-amber-300">
                {row.litres}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SalarySlipPreview({ t }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-purple-200/80 dark:border-purple-800/50 p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Icon name="receipt_long" className="text-[17px] text-purple-600 dark:text-purple-300" />
          <span className="font-[Plus_Jakarta_Sans] text-[13px] font-bold text-slate-900 dark:text-white">
            {t('additionalServices.staffPreview.title', 'Salary Slip')}
          </span>
        </div>
        <span className="text-[11.5px] font-bold text-purple-700 dark:text-purple-300">
          {t('additionalServices.staffPreview.month', 'October 2026')}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('additionalServices.staffPreview.employeeLabel', 'Employee')}
          </div>
          <div className="text-[13.5px] font-bold text-slate-900 dark:text-white mt-0.5 break-words">
            {t('additionalServices.staffPreview.employeeName', 'Kavitha Rao')}
          </div>
        </div>

        <div>
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('additionalServices.staffPreview.staffIdLabel', 'Staff ID')}
          </div>
          <div className="text-[13.5px] font-bold text-slate-900 dark:text-white mt-0.5">
            {t('additionalServices.staffPreview.staffId', 'STF-104')}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-[11.5px]">
        <span className="text-slate-600 dark:text-slate-300 font-medium">
          {t('additionalServices.staffPreview.attendanceNote', 'On-site attendance & leave synced')}
        </span>
        <span className="font-bold text-purple-700 dark:text-purple-300">
          {t('additionalServices.staffPreview.status', 'Slip Issued')}
        </span>
      </div>
    </div>
  )
}

function ExpenseReportPreview({ t }) {
  const weeks = t('additionalServices.expensesPreview.weeks', ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'])
  const barHeights = ['52%', '78%', '44%', '88%']

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-800/50 p-4 shadow-2xs">
      <div className="flex flex-col gap-0.5 mb-3">
        <div className="flex items-center gap-2">
          <Icon name="bar_chart" className="text-[17px] text-emerald-600 dark:text-emerald-300" />
          <span className="font-[Plus_Jakarta_Sans] text-[13px] font-bold text-slate-900 dark:text-white">
            {t('additionalServices.expensesPreview.title', 'Expense Report')}
          </span>
        </div>
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {t('additionalServices.expensesPreview.period', 'Reporting period: Weekly & Monthly (Oct 2026)')}
        </p>
      </div>

      {/* Simple illustrative bar chart */}
      <div
        className="grid grid-cols-4 gap-3 items-end h-[88px] pt-2 px-2.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60"
        aria-hidden="true"
      >
        {barHeights.map((height, idx) => (
          <div key={idx} className="h-full flex flex-col items-center justify-end gap-1 pb-1.5">
            <div className="w-full max-w-[28px] flex-1 flex items-end">
              <div
                className="w-full rounded-t-md bg-emerald-500/85 dark:bg-emerald-400/80"
                style={{ height }}
              />
            </div>
            <span className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 leading-none">
              {Array.isArray(weeks) && weeks[idx] ? weeks[idx] : `Wk ${idx + 1}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ManagementDashboardPreview({ t }) {
  const items = [
    {
      label: t('additionalServices.managementPreview.expenses', 'Expenses'),
      sub: t('additionalServices.managementPreview.expensesSub', 'Logs updated'),
      icon: 'account_balance_wallet',
    },
    {
      label: t('additionalServices.managementPreview.staff', 'Staff'),
      sub: t('additionalServices.managementPreview.staffSub', 'On-site & leave'),
      icon: 'groups',
    },
    {
      label: t('additionalServices.managementPreview.fees', 'Fee collection'),
      sub: t('additionalServices.managementPreview.feesSub', 'Status & dues'),
      icon: 'receipt_long',
    },
    {
      label: t('additionalServices.managementPreview.reports', 'Reports'),
      sub: t('additionalServices.managementPreview.reportsSub', 'Ready to review'),
      icon: 'analytics',
    },
  ]

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-blue-200/80 dark:border-blue-800/50 p-4 shadow-2xs">
      <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800">
        <Icon name="dashboard" className="text-[17px] text-[#2a2fff] dark:text-[#93c5fd]" />
        <span className="font-[Plus_Jakarta_Sans] text-[13px] font-bold text-slate-900 dark:text-white">
          {t('additionalServices.managementPreview.title', 'Institution Overview')}
        </span>
      </div>

      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <div
            key={item.icon}
            className="rounded-xl bg-slate-50/90 dark:bg-slate-800/65 border border-slate-200/70 dark:border-slate-700/70 px-3 py-2 flex items-start gap-2"
          >
            <Icon name={item.icon} className="text-[15px] text-[#2a2fff] dark:text-[#93c5fd] mt-0.5 shrink-0" />
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-slate-900 dark:text-white leading-snug break-words">
                {item.label}
              </div>
              <div className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 leading-snug break-words">
                {item.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CampusOperationsSection() {
  const { t } = useTranslation()

  const panels = [
    {
      id: 'transport',
      icon: 'directions_bus',
      title: t('additionalServices.transportTitle', 'Bus diesel tracking'),
      desc: t('additionalServices.transportDesc', 'Record diesel usage for each institution bus.'),
      theme: {
        panel: 'bg-[#fff4ec] dark:bg-amber-950/25 border-orange-300/80 dark:border-amber-700/50',
        iconBox: 'bg-white dark:bg-slate-900/85 border-orange-200 dark:border-amber-800/60 text-orange-600 dark:text-amber-300',
      },
      preview: <DieselLogPreview t={t} />,
    },
    {
      id: 'staff-payroll',
      icon: 'badge',
      title: t('additionalServices.staffAdminTitle', 'Staff & payroll'),
      desc: t(
        'additionalServices.staffAdminDesc',
        'Record on-site staff attendance with face recognition, manage salaries, issue salary slips, and track and approve leave.'
      ),
      theme: {
        panel: 'bg-[#f4f0ff] dark:bg-purple-950/25 border-purple-300/80 dark:border-purple-700/50',
        iconBox: 'bg-white dark:bg-slate-900/85 border-purple-200 dark:border-purple-800/60 text-purple-600 dark:text-purple-300',
      },
      preview: <SalarySlipPreview t={t} />,
    },
    {
      id: 'expenses',
      icon: 'account_balance_wallet',
      title: t('additionalServices.expensesTitle', 'Institutional expenses'),
      desc: t(
        'additionalServices.expensesDesc',
        'Record institutional expenses and review weekly and monthly expense reports.'
      ),
      theme: {
        panel: 'bg-[#ecfaf3] dark:bg-emerald-950/25 border-emerald-300/80 dark:border-emerald-700/50',
        iconBox: 'bg-white dark:bg-slate-900/85 border-emerald-200 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-300',
      },
      preview: <ExpenseReportPreview t={t} />,
    },
    {
      id: 'management-dashboard',
      icon: 'analytics',
      title: t('additionalServices.managementTitle', 'Management dashboard'),
      desc: t(
        'additionalServices.managementDesc',
        'Review expenses, staff, fee collection, and institution reports in one dashboard.'
      ),
      theme: {
        panel: 'bg-[#eef5ff] dark:bg-blue-950/25 border-blue-300/80 dark:border-blue-700/50',
        iconBox: 'bg-white dark:bg-slate-900/85 border-blue-200 dark:border-blue-800/60 text-[#2a2fff] dark:text-[#93c5fd]',
      },
      preview: <ManagementDashboardPreview t={t} />,
    },
  ]

  return (
    <section
      id="campus-operations"
      className="px-margin-mobile md:px-margin-desktop py-20 md:py-24 bg-white dark:bg-[#0a0f1d] border-b border-slate-200/60 dark:border-slate-800 transition-colors duration-250"
    >
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-[Plus_Jakarta_Sans] text-[32px] md:text-[42px] font-extrabold leading-[1.18] tracking-[-0.02em] text-slate-900 dark:text-white mb-8 md:mb-10">
          {t('additionalServices.title', 'Manage the Whole Campus')}
        </h2>

        {/* 2x2 Panel Grid on Desktop & Tablet, Single Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {panels.map((panel) => (
            <div
              key={panel.id}
              className={`rounded-3xl border-[1.5px] p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 h-full transition-colors duration-200 ${panel.theme.panel}`}
            >
              {/* Title, Icon Accent & Description at Top */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs ${panel.theme.iconBox}`}
                  >
                    <Icon name={panel.icon} className="text-[20px]" />
                  </div>
                  <h3 className="font-[Plus_Jakarta_Sans] text-[20px] sm:text-[22px] font-extrabold text-slate-900 dark:text-white leading-snug break-words">
                    {panel.title}
                  </h3>
                </div>

                <p className="text-[14.5px] sm:text-[15.5px] text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                  {panel.desc}
                </p>
              </div>

              {/* Preview Card Underneath */}
              <div className="w-full mt-auto">
                {panel.preview}
              </div>
            </div>
          ))}
        </div>

        {/* Left-Aligned Enquiry CTA */}
        <div className="mt-8 md:mt-10 flex justify-start">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-2xl bg-[#2a2fff] hover:bg-[#1e24db] text-white font-bold text-[14px] sm:text-[15px] shadow-md shadow-[#2a2fff]/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff] focus-visible:ring-offset-2"
          >
            <span>{t('additionalServices.enquireBtn', 'Enquire about campus operations')}</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </a>
        </div>
      </div>
    </section>
  )
}
