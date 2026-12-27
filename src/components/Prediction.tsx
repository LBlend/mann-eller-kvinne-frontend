import { useContext, useEffect, useState } from "react"
import { useDebounce } from "use-debounce"
import { InputContext } from "../contexts/InputContext"

// Component styling
import styles from "./Prediction.module.css"

// Utils
import { predict } from "../utils/Api"
import {
  setDefaultColors,
  setFemaleColors,
  setMaleColors,
} from "../utils/Colors"

// Types
import { PredictionOutput } from "../utils/Types"

const toPercent = (number: number) => `${Math.round(number * 100)}%`

const noPrediction: PredictionOutput = {
  male: 0,
  female: 0,
}

const genderOf = (prediction: PredictionOutput) => {
  if (prediction.male > prediction.female) return "mann"
  if (prediction.male < prediction.female) return "kvinne"
  return "begge?"
}

const Prediction = () => {
  const [predicting, setPredicting] = useState(false)
  const [updated, setUpdated] = useState(false)
  const [error, setError] = useState("")
  const [prediction, setPrediction] = useState<PredictionOutput>(noPrediction)
  const { state } = useContext(InputContext)
  const [, textDebounce] = useDebounce(state.text, 1000)
  const typing = textDebounce.isPending()

  // Set colors on prediction
  useEffect(() => {
    if (prediction.male > prediction.female) {
      setMaleColors()
    } else if (prediction.male < prediction.female) {
      setFemaleColors()
    } else {
      setDefaultColors()
    }
  }, [prediction])

  // Predict if text, set defaults if not
  useEffect(() => {
    const text = state.text.trim()
    setUpdated(false)

    if (!text) {
      setPredicting(false)
      setError("")
      setPrediction(noPrediction)
      return
    }

    // Cancel stale requests on edit; debounce only the next prediction.
    if (!typing && state.model) {
      if (text.length > 10000) {
        setPredicting(false)
        setError("Teksten er for lang. Prøv med en mindre tekst")
        setPrediction(noPrediction)
        return
      }
      const controller = new AbortController()
      let updateTimer: number
      setPredicting(true)
      predict(text, state.model, controller.signal)
        .then(res => {
          if (controller.signal.aborted) return
          const { male, female } = res.probability
          if (!Number.isFinite(male) || !Number.isFinite(female)) {
            throw new Error("Incomplete prediction")
          }
          setError("")
          setPrediction({ male, female })
          setUpdated(true)
          updateTimer = window.setTimeout(() => setUpdated(false), 2000)
        })
        .catch(() => {
          if (controller.signal.aborted) return
          setError("Noe gikk galt")
          setPrediction(noPrediction)
        })
        .finally(() => {
          if (controller.signal.aborted) return
          setPredicting(false)
        })
      return () => {
        controller.abort()
        window.clearTimeout(updateTimer)
      }
    }
  }, [state.text, state.model, typing])

  const renderOutput = () => {
    if (predicting) {
      return (
        <div id={styles.loading}>
          <p>Gjetter...</p>
          <div className={styles.spinner} aria-hidden="true" />
        </div>
      )
    }

    if (prediction.male || prediction.female) {
      return (
        <div id={styles.prediction}>
          <p className={styles.separator}>
            Du er sannsynligvis en <b>{genderOf(prediction)}</b>
          </p>
          <p>Sannsynlighet for mann: {toPercent(prediction.male)}</p>
          <p>Sannsynlighet for kvinne: {toPercent(prediction.female)}</p>
          {updated && (
            <span className={styles.updated}>
              <span aria-hidden="true">✓</span> Oppdatert
            </span>
          )}
        </div>
      )
    }

    if (error) {
      return (
        <div id={styles.prediction}>
          <p className={styles.error}>{error}</p>
        </div>
      )
    }

    return (
      <div id={styles.prediction}>
        <p>
          ingenting... <i>foreløpig</i> 👀
        </p>
      </div>
    )
  }

  return (
    <div id={styles.predictionContainer}>
      <h2>🤖 Maskinen gjetter 🤖</h2>
      <div role="status" aria-atomic="true">
        {renderOutput()}
      </div>
    </div>
  )
}

export default Prediction
