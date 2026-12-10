import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Lock, Menu } from 'lucide-react'
import { Brand } from '../Brand'
import { topics, upcoming } from './curriculum'
import { Lesson } from './Lesson'
import { progressPercentage, useCourseProgress } from './progress'
import { courseHref, topicHref } from './routes'
import './course.css'

const chapterNumber = (index: number) => String(index + 1).padStart(2, '0')

function Roadmap({ active, completed, onNavigate }: { active?: string; completed: string[]; onNavigate: () => void }) {
  return (
    <ol className="chapter-list">
      {topics.map(({ id, title }, index) => (
        <li key={id}>
          <a href={topicHref(id)} aria-current={active === id ? 'page' : undefined} onClick={onNavigate}>
            <span className="chapter-number" aria-hidden="true">{chapterNumber(index)}</span>
            <span>{title}</span>
            {completed.includes(id) && <span className="chapter-status" title="Completed">
              <Check size={16} aria-hidden="true" /><span className="sr-only"> Completed</span>
            </span>}
          </a>
        </li>
      ))}
      {upcoming.map((title, index) => (
        <li key={title} className="chapter-upcoming">
          <span className="chapter-number" aria-hidden="true">{chapterNumber(index + topics.length)}</span>
          <span>{title}</span><span className="chapter-status"><Lock size={13} aria-hidden="true" /> Upcoming</span>
        </li>
      ))}
    </ol>
  )
}

export default function Course({ topicId }: { topicId: string }) {
  const index = topics.findIndex((topic) => topic.id === topicId)
  const topic = topics[index]
  const previous = topics[index - 1]
  const next = topics[index + 1]
  const [menuOpen, setMenuOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  const { progress, storageError, toggleCompleted, saveScore, reset } = useCourseProgress(topic?.id)
  const completed = topic ? progress.completed.includes(topic.id) : false
  const percentage = progressPercentage(progress.completed.length)
  const remaining = topics.length - progress.completed.length

  useEffect(() => {
    main.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [topicId])

  useEffect(() => {
    const chapters = sidebar.current?.querySelector('nav')
    const panel = chapters && chapters.scrollHeight > chapters.clientHeight ? chapters : sidebar.current
    const active = panel?.querySelector('[aria-current="page"]')
    if (!panel || !active || !active.getClientRects().length || panel.scrollHeight <= panel.clientHeight) return
    const panelRect = panel.getBoundingClientRect()
    const linkRect = active.getBoundingClientRect()
    if (linkRect.top < panelRect.top) panel.scrollTop += linkRect.top - panelRect.top - 8
    if (linkRect.bottom > panelRect.bottom) panel.scrollTop += linkRect.bottom - panelRect.bottom + 8
  }, [topicId, menuOpen])

  function resetProgress() {
    if (!window.confirm('Reset your completed lessons, last visited lesson, and Core Java quiz scores?')) return
    reset()
    window.location.hash = courseHref
  }

  const progressPanel = (
    <section className="course-progress" aria-labelledby="java-progress-title">
      <div><h2 id="java-progress-title"><label htmlFor="java-progress">Course progress</label></h2><strong>{percentage}%</strong></div>
      <progress id="java-progress" value={progress.completed.length} max={topics.length} />
      <p>{progress.completed.length} of {topics.length} available lessons completed <span aria-hidden="true">·</span> {remaining} remaining</p>
      {storageError && <p role="status">Your progress could not be saved in this browser.</p>}
    </section>
  )

  return (
    <div className="java-course">
      <a className="skip-link" href={topic ? topicHref(topic.id) : courseHref} onClick={(event) => {
        event.preventDefault()
        main.current?.focus()
      }}>Skip to lesson content</a>
      <header className="course-header">
        <div className="container-shell">
          <Brand />
          <nav aria-label="Course links">
            <a className="course-back" href="#courses"><ArrowLeft size={16} aria-hidden="true" /> All courses</a>
            <a className="course-brand" href={courseHref}>Course overview</a>
          </nav>
        </div>
      </header>

      <div className="container-shell course-layout">
        <aside className="course-sidebar" ref={sidebar}>
          <button className="course-menu" type="button" aria-expanded={menuOpen} aria-controls="java-chapters"
            onClick={() => setMenuOpen(!menuOpen)}><Menu size={18} aria-hidden="true" /> Chapters</button>
          <nav id="java-chapters" className={menuOpen ? 'chapters is-open' : 'chapters'} aria-label="Course chapters">
            <h2>Chapters</h2>
            <Roadmap active={topic?.id} completed={progress.completed} onNavigate={() => setMenuOpen(false)} />
          </nav>
        </aside>

        <main ref={main} className="course-main" tabIndex={-1}>
          {topic && <nav className="lesson-breadcrumbs" aria-label="Breadcrumb">
            <a href="#courses">Courses</a><span aria-hidden="true">/</span>
            <a href={courseHref}>Core Java</a><span aria-hidden="true">/</span>
            <span aria-current="page">{topic.title}</span>
          </nav>}
          {topic ? (
            <>
              <div className="course-title">
                <p>Topic {chapterNumber(index)}</p>
                <h1>{topic.title}</h1>
              </div>
              {progressPanel}
              <div className="lesson-content">
                <Lesson key={topic.id} topic={topic} score={progress.scores[topic.id]} onScore={(score) => saveScore(topic.id, score)} />
              </div>
              <div className="lesson-controls">
                <button type="button" className="course-button" aria-pressed={completed} onClick={() => toggleCompleted(topic.id)}>
                  {completed ? <><Check size={17} aria-hidden="true" /> Completed</> : 'Mark as Completed'}
                </button>
                <nav aria-label="Topic navigation">
                  {previous
                    ? <a className="course-button outline" href={topicHref(previous.id)}><ArrowLeft size={16} aria-hidden="true" /><span>Previous Topic<small>{previous.title}</small></span></a>
                    : <button type="button" className="course-button outline" disabled>Previous Topic</button>}
                  {next
                    ? <a className="course-button outline" href={topicHref(next.id)}><span>Next Topic<small>{next.title}</small></span><ArrowRight size={16} aria-hidden="true" /></a>
                    : <button type="button" className="course-button outline" disabled>Next Topic</button>}
                </nav>
              </div>
            </>
          ) : (
            <>
              <div className="course-title dashboard-title">
                <h1>Core Java</h1>
                <p>Write and run your first Java program. Then practice storing values, working with operators, and converting between types.</p>
                <a className="course-button" href={topicHref(progress.last ?? topics[0].id)}>
                  Continue Learning <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              {progressPanel}
              <section className="lesson-section">
                <h2>Learning roadmap</h2>
                <ol className="roadmap-stages">
                  <li><span className="roadmap-marker" aria-hidden="true">1</span><div><strong>Get Java running</strong><p>Learn how Java runs, set up the tools, and write your first program.</p></div></li>
                  <li><span className="roadmap-marker" aria-hidden="true">2</span><div><strong>Practice the basics</strong><p>Read the parts of a Java statement. Work with variables, operators, and type conversions.</p></div></li>
                  <li><span className="roadmap-marker" aria-hidden="true"><Lock size={15} /></span><div><strong>Upcoming topics</strong><p>Explore conditions, loops, arrays, methods, object-oriented programming (OOP), and more as lessons become available.</p></div></li>
                </ol>
              </section>
              <section className="lesson-section">
                <h2>Completed lessons</h2>
                {progress.completed.length ? <ul>{topics.filter(({ id }) => progress.completed.includes(id)).map(({ id, title }) => (
                  <li key={id}><a href={topicHref(id)}>{title}</a></li>
                ))}</ul> : <p>No lessons completed yet.</p>}
              </section>
            </>
          )}
          <div className="course-reset">
            <button type="button" onClick={resetProgress}>Reset progress</button>
          </div>
        </main>
      </div>
    </div>
  )
}
