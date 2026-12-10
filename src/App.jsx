import { useState } from 'react'
import './App.css'

const eras = [
	{
		year: '1996',
		title: 'A pocket-sized beginning',
		text: 'Satoshi Tajiri’s childhood love of bug collecting grows into Pokémon Red & Green in Japan. The Game Boy debut introduces 151 original species and trading as a core mechanic.',
		quote: 'A small handheld world grew into a shared obsession.',
		tag: 'ORIGINS',
	},
	{
		year: '1998',
		title: 'The world catches on',
		text: 'Pokémon Red & Blue arrive overseas alongside the animated series and trading cards, turning the franchise into a global phenomenon.',
		quote: 'The adventure crossed borders, screens, and generations.',
		tag: 'BREAKTHROUGH',
	},
	{
		year: '2002',
		title: 'Hoenn and evolution',
		text: 'Ruby & Sapphire add 135 species, abilities and double battles, while the series continues to evolve its worlds and mechanics.',
		quote: 'New regions proved that the journey could always begin again.',
		tag: 'EXPANSION',
	},
	{
		year: '2016',
		title: 'Adventure goes global',
		text: 'Pokémon GO places the quest to catch Pokémon into the real world, becoming a cultural touchstone and reintroducing the franchise to millions.',
		quote: 'The wild became everywhere, and everyone could become a trainer.',
		tag: 'CULTURE',
	},
	{
		year: '2022',
		title: 'An open-world future',
		text: 'Pokémon Scarlet & Violet usher the main RPG series into a seamless, open Paldea region with returning, evolving traditions.',
		quote: 'The future of Pokémon is open: less a road, more a horizon.',
		tag: 'NEW ERA',
	},
]

const milestones = [
	{ number: '151', label: 'Original species' },
	{ number: '9', label: 'Generations' },
	{ number: '74+', label: 'Countries reached' },
]

const regions = [
	{ name: 'Kanto', year: '1996', note: 'The journey begins', color: '#dc4a45' },
	{ name: 'Johto', year: '1999', note: 'Tradition meets discovery', color: '#d8ad42' },
	{ name: 'Hoenn', year: '2002', note: 'Land and sea unite', color: '#4b9a98' },
	{ name: 'Sinnoh', year: '2006', note: 'Legends take shape', color: '#8f86ad' },
	{ name: 'Unova', year: '2010', note: 'A bolder new scale', color: '#4e8395' },
	{ name: 'Kalos', year: '2013', note: 'Beauty in transformation', color: '#b86b8d' },
	{ name: 'Alola', year: '2016', note: 'New bonds, new forms', color: '#d66c52' },
	{ name: 'Galar', year: '2019', note: 'A world of champions', color: '#8e4249' },
	{ name: 'Paldea', year: '2022', note: 'Freedom beyond the road', color: '#9a5864' },
]

function App() {
	const [activeEra, setActiveEra] = useState(0)

	return (
		<main>
			<nav className="nav" aria-label="Main navigation">
				<a className="brand" href="#top" aria-label="Poké Archive home">
					<span className="brand-mark">
						<span />
					</span>
					<span>POKÉ </span>
					<b>ARCHIVE</b>
				</a>
				<div className="nav-links">
					<a href="#timeline">Timeline</a>
					<a href="#regions">Regions</a>
					<a href="#legacy">Legacy</a>
				</div>
				<a className="nav-button" href="#timeline">
					Explore history <span>↘</span>
				</a>
			</nav>

			<section className="hero-section" id="top">
				<div className="hero-copy">
					<p className="eyebrow">
						<span>●</span> THE COMPLETE HISTORY / 1996—NOW
					</p>
					<h1>
						Gotta catch
						<br />
						<em>the legacy.</em>
					</h1>
					<p className="dek">
						From a pair of Game Boy cartridges to a worldwide cultural phenomenon—trace
						the three decades that changed play forever.
					</p>
					<div className="hero-actions">
						<a className="primary-button" href="#timeline">
							Start the journey <span>→</span>
						</a>
						<a className="text-link" href="#legacy">
							View the milestones <span>↓</span>
						</a>
					</div>
				</div>

				<div
					className="hero-art"
					aria-label="Stylized Poké Ball illustration"
				>
					<div className="sun-grid" />
					<div className="orbit orbit-one" />
					<div className="orbit orbit-two" />
					<div className="pokeball">
						<div className="pokeball-top" />
						<div className="pokeball-line" />
						<div className="pokeball-button">
							<span />
						</div>
					</div>
					<span className="spark spark-one">✦</span>
					<span className="spark spark-two">✦</span>
					<span className="year-stamp">
						EST. <b>1996</b>
					</span>
				</div>
			</section>

			<div
				className="ticker"
				aria-label="Pokémon history highlights"
			>
				<div>
					RED & GREEN <b>◆</b> 1996 <b>◆</b> NEW FRONTIERS <b>◆</b> GLOBAL PHENOMENON{' '}
					<b>◆</b> THE NEXT CHAPTER <b>◆</b> RED & GREEN <b>◆</b>
				</div>
			</div>

			<section className="timeline-section" id="timeline">
				<div className="section-heading">
					<p className="eyebrow dark">
						<span>01</span> A LEGEND IN THE MAKING
					</p>
					<h2>
						Three decades.
						<br />
						<em>One shared journey.</em>
					</h2>
				</div>

				<div className="timeline-layout">
					<div
						className="year-list"
						role="tablist"
						aria-label="Pokémon eras"
					>
						{eras.map((era, index) => (
							<button
								key={era.year}
								className={
									activeEra === index ? 'year active' : 'year'
								}
								onClick={() => setActiveEra(index)}
								role="tab"
								aria-selected={activeEra === index}
							>
								<span>{String(index + 1).padStart(2, '0')}</span>
								<strong>{era.year}</strong>
							</button>
						))}
					</div>

					<article
						className="era-card"
						key={eras[activeEra].year}
					>
						<div className="era-meta">
							<span>{eras[activeEra].tag}</span>
							<span>CHAPTER {activeEra + 1} / 5</span>
						</div>
						<div className="era-visual">
							<div className="moon" />
							<div className="silhouette">
								<span className="ear ear-left" />
								<span className="ear ear-right" />
								<span className="eye eye-left" />
								<span className="eye eye-right" />
							</div>
							<span className="era-year">{eras[activeEra].year}</span>
						</div>
						<div className="era-content">
							<h3>{eras[activeEra].title}</h3>
							<p>{eras[activeEra].text}</p>
							<blockquote className="era-quote">
								“{eras[activeEra].quote}”
							</blockquote>
						</div>
					</article>
				</div>
			</section>

			<section className="regions-section" id="regions">
				<div className="regions-heading">
					<p className="eyebrow dark"><span>02</span> THE WORLD EXPANDS</p>
					<h2>Every region,<br /><em>a new beginning.</em></h2>
				</div>
				<div className="region-grid">
					{regions.map((region, index) => (
						<article className="region-card" key={region.name} style={{ '--region-color': region.color }}>
							<div className="region-number">{String(index + 1).padStart(2, '0')}</div>
							<div className="region-compass"><span /></div>
							<div className="region-info">
								<span>{region.year}</span>
								<h3>{region.name}</h3>
								<p>{region.note}</p>
							</div>
						</article>
					))}
				</div>
			</section>

			<section className="legacy-section" id="legacy">
				<div className="legacy-top">
					<p className="eyebrow">
						<span>03</span> THE LEGACY
					</p>
					<h2>
						More than a
						<br />
						game. <em>A world.</em>
					</h2>
				</div>
				<div className="stats">
					{milestones.map((item) => (
						<div className="stat" key={item.label}>
							<strong>{item.number}</strong>
							<span>{item.label}</span>
						</div>
					))}
				</div>
			</section>

			<section className="quote-section">
				<div className="quote-mark">“</div>
				<blockquote>
					The heart of Pokémon has always been simple:
					<br />
					<em>people, friendship, and a sense of wonder.</em>
				</blockquote>
				<p>— A philosophy carried across every region</p>
			</section>

			<footer id="about">
				<div className="footer-brand">
					<div className="brand footer-logo">
						<span className="brand-mark">
							<span />
						</span>
						<span>POKÉ </span>
						<b>ARCHIVE</b>
					</div>
					<p>
						An independent fan-made history
						<br />
						of a world built to explore.
					</p>
				</div>
				<div className="footer-links">
					<a href="#top">Back to top ↑</a>
					<a href="#timeline">Timeline</a>
					<a href="#regions">Regions</a>
					<a href="#legacy">Legacy</a>
				</div>
				<p className="disclaimer">
					© {new Date().getFullYear()} Poké Archive. All rights reserved.
					<br />
					Unofficial fan project. Pokémon and Pokémon character names are trademarks
					of Nintendo, Game Freak, and Creatures.
				</p>
			</footer>
		</main>
	)
}

export default App
