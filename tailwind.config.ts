import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'display': ['Cormorant Garamond', 'Georgia', 'serif'],
				'work': ['Work Sans', 'Inter', 'system-ui', 'sans-serif'],
				'ballet': ['Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
				'script': ['Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
				/* Editorial serif — headlines everywhere. `playfair` kept as an
				   alias so legacy pages inherit the new face automatically. */
				'newsreader': ['Newsreader', 'Cormorant Garamond', 'Georgia', 'serif'],
				'playfair': ['Newsreader', 'Cormorant Garamond', 'Georgia', 'serif'],
				'cormorant': ['Newsreader', 'Cormorant Garamond', 'Georgia', 'serif'],
				/* Neutral sans — body copy. `manrope` aliased for the same reason. */
				'barlow': ['Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
				'manrope': ['Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				ink: 'hsl(var(--ink))',
				ds: {
					ink: 'hsl(var(--ds-ink))',
					forest: 'hsl(var(--ds-forest))',
					gold: 'hsl(var(--ds-gold))',
					ivory: 'hsl(var(--ds-ivory))',
					paper: 'hsl(var(--ds-paper))',
					stone: 'hsl(var(--ds-stone))',
					blush: 'hsl(var(--ds-blush))',
					clay: 'hsl(var(--ds-clay))',
					bone: 'hsl(var(--ds-bone))',
					graphite: 'hsl(var(--ds-graphite))',
				},
				sand: 'hsl(var(--sand))',
				bronze: 'hsl(var(--bronze-accent))',
				'bronze-strong': 'hsl(var(--bronze-strong))',
				'bronze-on-ink': 'hsl(var(--bronze-on-ink))',
				'ink-foreground': 'hsl(var(--ink-foreground))',
				gold: {
					pure: 'hsl(var(--pure-gold))',
					warm: 'hsl(var(--warm-gold))',
					antique: 'hsl(var(--antique-gold))',
					rose: 'hsl(var(--rose-gold))',
					champagne: 'hsl(var(--champagne))',
					bronze: 'hsl(var(--bronze))'
				},
				baroque: {
					rose: 'hsl(var(--dusty-rose))',
					teal: 'hsl(var(--aged-teal))',
					burgundy: 'hsl(var(--burgundy))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'page-next': {
					'0%': { transform: 'rotateY(14deg) translateX(3%)', opacity: '0.35' },
					'100%': { transform: 'rotateY(0deg) translateX(0)', opacity: '1' }
				},
				'page-prev': {
					'0%': { transform: 'rotateY(-14deg) translateX(-3%)', opacity: '0.35' },
					'100%': { transform: 'rotateY(0deg) translateX(0)', opacity: '1' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'page-next': 'page-next 0.5s ease-out',
				'page-prev': 'page-prev 0.5s ease-out'
			}

		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
