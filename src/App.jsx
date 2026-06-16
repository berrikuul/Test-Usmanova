import { useState } from 'react'
import heroImage from './assets/hero.png'
import trustGymImage from './assets/two_hero.png'
import trustBeachImage from './assets/three_hero.png'
import trustResultImage from './assets/four_hero.png'
import methodImage from './assets/hero2.png'
import slimImage from './assets/hero3.png'
import glutesImage from './assets/hero4.png'
import './App.css'

const benefits = [
  'Вице-чемпионка мира и чемпионка России по фитнес-бикини',
  'Профессиональный фитнес-тренер с опытом более 15 лет',
  'Мама 2-х детей. Всего за 100 дней после первых родов похудела на 20 кг',
  'Автор первых в России масштабных марафонов стройности',
  'Чемпионка России и мира по жиму лёжа',
]

const gallery = [
  {
    image: trustGymImage,
    alt: 'Екатерина Усманова в спортивном зале',
    className: 'wide',
  },
  {
    image: trustBeachImage,
    alt: 'Екатерина Усманова на пляже',
    className: 'portrait',
  },
  {
    image: trustResultImage,
    alt: 'Результат участницы фитнес-программы',
    className: 'portrait',
  },
]

const programs = [
  {
    title: 'Метод Усмановой',
    label: 'Флагман',
    copy: 'Освоите технику и втянетесь в регулярные тренировки без травм и через силу. Первая программа, с которой начинают все ученицы Кати.',
    image: methodImage,
    alt: 'Екатерина Усманова с гантелей',
    featured: true,
  },
  {
    title: 'Стройности',
    label: 'Марафон',
    copy: 'Первый видимый результат за 21 день: уходит первый жир, появляется тонус и лёгкость. Для тех, кто стартует с нуля.',
    image: slimImage,
    alt: 'Программа стройности',
  },
  {
    title: 'Упругая попа 1.0',
    label: 'Марафон',
    copy: 'Первый объём и подтянутость ягодиц с собственным весом. Для тех, кто впервые целенаправленно работает над попой.',
    image: glutesImage,
    alt: 'Программа для ягодиц',
  },
]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [selectedProgram, setSelectedProgram] = useState(programs[0])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formState, setFormState] = useState({ name: '', phone: '', goal: 'Похудеть' })
  const [formStatus, setFormStatus] = useState('')

  const openForm = (program = programs[0]) => {
    setSelectedProgram(program)
    setIsModalOpen(true)
    setFormStatus('')
  }

  const scrollToPrograms = () => {
    const programsSection = document.querySelector('#programs')
    if (!programsSection) return

    window.scrollTo({
      top: programsSection.getBoundingClientRect().top + window.scrollY,
      behavior: 'auto',
    })
  }

  const submitLead = (event) => {
    event.preventDefault()

    if (!formState.name.trim() || formState.phone.replace(/\D/g, '').length < 10) {
      setFormStatus('Заполните имя и телефон, чтобы мы могли связаться с вами.')
      return
    }

    const lead = {
      ...formState,
      program: selectedProgram.title,
      createdAt: new Date().toISOString(),
    }

    const leads = JSON.parse(localStorage.getItem('usmanova-fit-leads') || '[]')
    localStorage.setItem('usmanova-fit-leads', JSON.stringify([...leads, lead]))
    setFormStatus(`Заявка на «${selectedProgram.title}» отправлена. Мы сохранили её локально.`)
    setFormState({ name: '', phone: '', goal: 'Похудеть' })
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">онлайн-фитнес</p>
          <h1>Приведите тело в форму с чемпионкой Катей Усмановой</h1>
          <p className="hero-subtitle">без диет, голода и запретов с пользой для здоровья</p>
          <p className="hero-text">
            Похудеть, подтянуть попу и живот, набрать форму в зале, восстановиться после
            родов — тренировки и питание под вашу цель
          </p>
          <button className="primary-button" type="button" onClick={scrollToPrograms}>
            Выбрать программу
          </button>
          <p className="vpn-note">Для корректной работы сайта отключите VPN</p>
        </div>

        <div className="hero-media">
          <img src={heroImage} alt="Екатерина Усманова с гантелью" />
        </div>
      </section>

      <section className="trust-section">
        <div className="section-heading">
          <h2>
            Доверьте свое тело чемпионке фитнес-бикини и тренеру{' '}
            <span>Кате Усмановой</span>
          </h2>
          <p>
            С 2015 года создаёт топовые тренировки для идеальных ягодиц, плоского живота
            и стройности без жёстких диет. Уже более 580 000+ участниц тренируются с Катей.
          </p>
        </div>

        <div className="trust-card">
          <ul className="benefits-list">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span aria-hidden="true">◆</span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="trust-gallery" aria-live="polite">
            {gallery.map((photo, index) => (
              <button
                className={`trust-photo ${photo.className} ${activeSlide === index ? 'active' : ''}`}
                key={photo.alt}
                type="button"
                aria-label={photo.alt}
                onClick={() => setActiveSlide(index)}
              >
                <img src={photo.image} alt="" />
              </button>
            ))}
          </div>

          <div className="gallery-controls">
            <button
              type="button"
              aria-label="Предыдущий слайд"
              onClick={() => setActiveSlide((activeSlide + gallery.length - 1) % gallery.length)}
            >
              ←
            </button>
            <span>Листайте вправо</span>
            <button
              type="button"
              aria-label="Следующий слайд"
              onClick={() => setActiveSlide((activeSlide + 1) % gallery.length)}
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section id="programs" className="programs-section">
        <h2>Тренировки дома</h2>
        <div className="program-list">
          {programs.map((program) => (
            <article className={`program-card ${program.featured ? 'featured' : ''}`} key={program.title}>
              <div className="program-media">
                <img src={program.image} alt={program.alt} />
              </div>
              <div className="program-content">
                <p className="program-label">{program.label}</p>
                <h3>{program.title}</h3>
                <p>{program.copy}</p>
                <button className="secondary-button" type="button" onClick={() => openForm(program)}>
                  Подробнее
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lead-section">
        <div>
          <h2>Подберите программу под цель</h2>
          <p>Форма работает: проверяет поля, сохраняет заявку в localStorage и показывает статус.</p>
        </div>
        <button className="primary-button compact" type="button" onClick={() => openForm(programs[0])}>
          Оставить заявку
        </button>
      </section>

      {isModalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setIsModalOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="lead-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="close-button" type="button" aria-label="Закрыть форму" onClick={() => setIsModalOpen(false)}>
              ×
            </button>
            <p className="program-label">{selectedProgram.label}</p>
            <h2 id="lead-title">{selectedProgram.title}</h2>
            <form onSubmit={submitLead}>
              <label>
                Имя
                <input
                  value={formState.name}
                  onChange={(event) => setFormState({ ...formState, name: event.target.value })}
                  placeholder="Анна"
                />
              </label>
              <label>
                Телефон
                <input
                  value={formState.phone}
                  onChange={(event) => setFormState({ ...formState, phone: event.target.value })}
                  placeholder="+7 999 123-45-67"
                />
              </label>
              <label>
                Цель
                <select
                  value={formState.goal}
                  onChange={(event) => setFormState({ ...formState, goal: event.target.value })}
                >
                  <option>Похудеть</option>
                  <option>Подтянуть ягодицы</option>
                  <option>Вернуться в форму после родов</option>
                  <option>Начать тренироваться дома</option>
                </select>
              </label>
              <button className="primary-button compact" type="submit">
                Отправить
              </button>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
