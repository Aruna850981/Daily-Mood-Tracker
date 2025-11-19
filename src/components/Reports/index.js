import {BarChart, Bar, CartesianGrid, XAxis, YAxis} from 'recharts'
import './index.css'
import Header from '../Header'
import MoodTrackerContext from '../../context/MoodTrackerContext'

const Reports = () => (
  <MoodTrackerContext.Consumer>
    {ctx => {
      const {
        calenderList,
        emojisListNew,
        onReportCalenderChange,
        calenderReportList,
        reportCalenderMonth,
      } = ctx

      return (
        <>
          <Header />
          <div
            data-testid="reportsBodyContainer"
            className="reports-body-container"
          >
            <h1
              data-testid="emojiReportHeading"
              className="emoji-report-heading"
            >
              Overall Emojis Reports
            </h1>
            <ul data-testid="emojiReportUl" className="emoji-report-ul">
              {emojisListNew.map(item => (
                <li
                  data-testid="emojiReportLi"
                  className="emoji-report-li"
                  key={item.id}
                >
                  <p data-testid="emojiLiPara" className="emoji-li-para">
                    {item.emojiName}
                  </p>
                  <img
                    data-testid="emojiLiImg"
                    className="emoji-li-img"
                    src={item.emojiUrl}
                    alt={item.emojiName}
                  />
                  <p data-testid="emojiCount" className="emoji-count">
                    {item.count}
                  </p>
                </li>
              ))}
            </ul>
            <div data-testid="monthlyContainer" className="monthly-container">
              <h1
                data-testid="monthlyReportsHeading"
                className="monthly-reports-heading"
              >
                Monthly Reports
              </h1>
              <select
                value={reportCalenderMonth}
                onChange={onReportCalenderChange}
                className="calender-select"
                data-testid="calenderSelect"
              >
                {calenderList.map(item => (
                  <option key={item.month} value={item.month}>
                    {item.monthName}
                  </option>
                ))}
              </select>
            </div>

            <BarChart
              width={1200}
              height={400}
              data={calenderReportList}
              margin={{top: 20, right: 30, left: 30, bottom: 40}}
              barCategoryGap="20%"
              barGap={5}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <YAxis
                tick={{fill: '#ccc', fontSize: 12}}
                allowDecimals={false}
                domain={[0, 8]}
                ticks={[0, 2, 4, 6, 8]}
              />

              {/* X-axis Category names (emojiName) */}
              <XAxis
                dataKey="emojiName"
                tick={{fill: '#ffbe38', fontSize: 14}}
                tickLine={false}
                axisLine={false}
                interval={0}
                minTickGap={0}
                padding={{left: 20, right: 20}}
              />

              <Bar
                dataKey="count"
                fill="#ffbe38"
                barSize={45}
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </div>
        </>
      )
    }}
  </MoodTrackerContext.Consumer>
)

export default Reports
