import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import nodeLogo from './assets/nodejsHex.svg'
import typescriptLogo from './assets/ts-logo-128.svg'
import viteLogo from '/vite.svg'

function App() {
    const [count, setCount] = useState(0)

    const { data } = useRequest()

    return (
        <div className="max-w-screen-xl mx-auto px-8 mt-20 items-center text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 place-items-center">
                <a href="https://vite.dev" className="inline" target="_blank">
                    <img
                        src={viteLogo}
                        className="h-[9em] p-[1.5em] will-change-filter transition duration-300 hover:drop-shadow-[0_0_2em_#646cffaa]"
                        alt="Vite logo"
                    />
                </a>
                <a href="https://react.dev" className="inline" target="_blank">
                    <img
                        src={reactLogo}
                        className="h-[9em] p-[1.5em] will-change-filter transition duration-300 motion-safe:animate-[spin_20s_linear_infinite] hover:drop-shadow-[0_0_2em_#61dafbaa]"
                        alt="React logo"
                    />
                </a>
                <a href="https://nodejs.org" target="_blank">
                    <img
                        src={nodeLogo}
                        className="h-[9em] p-[1.5em] will-change-filter transition duration-300 hover:drop-shadow-[0_0_2em_#83cd29aa]"
                        alt="Node.js logo"
                    />
                </a>
                <a href="https://typescriptlang.org" target="_blank">
                    <img
                        src={typescriptLogo}
                        className="h-[9em] p-[1.5em] will-change-filter transition duration-300 hover:drop-shadow-[0_0_2em_#3178c6aa]"
                        alt="TypeScript logo"
                    />
                </a>
            </div>
            <h1>Vite + React + Node + Typescript</h1>
            <div className="p-[2em]">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
                <p>
                    Edit <code>/packages/frontend/src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="text-[#888]">
                Click on the logos to learn more
            </p>
            <p>Node app health is {data.status}, uptime is {data?.uptime?.toFixed(0)} seconds</p>
        </div>
    )
}

const useRequest = () => {
    const [data, setData] = useState({} as { status: string; uptime: number })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/health')
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
                const result = await response.json()
                setData(result)
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    return { data, loading }
}

export default App
