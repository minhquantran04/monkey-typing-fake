'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
const SAMPLE_TEXT = 'The quick brown fox jumps over the lazy dog while typing speed increases.'

export default function TypingGame() {
	const [sampleText] = useState(SAMPLE_TEXT)
	const [userInput, setUserInput] = useState('')
	const [timeLeft, setTimeLeft] = useState(60)
	const [isRunning, setIsRunning] = useState(false)

	useEffect(() => {
		async function testConnection() {
			const { data, error } = await supabase.from('scores').select('*')
			console.log('data:', data, 'error:', error)
		}
		testConnection()
	}, [])

	return (
		<div>
			<p>{sampleText}</p>
			<textarea
				value={userInput}
				onChange={(e) => setUserInput(e.target.value)}
				placeholder='Start typing here...'
			/>
			<p>Time left: {timeLeft}s</p>
			<p>Status: {isRunning ? 'Running' : 'Idle'}</p>
		</div>
	)
}
