// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import Input from "../src/components/Input"
import Prediction from "../src/components/Prediction"
import { InputContextProvider } from "../src/contexts/InputContext"
import { predict } from "../src/utils/Api"
import { PredictionApiResult } from "../src/utils/Types"

vi.mock("../src/utils/Api", () => ({
  predict: vi.fn(),
}))

const mockedPredict = vi.mocked(predict)

const renderApp = () =>
  render(
    <InputContextProvider>
      <Input />
      <Prediction />
    </InputContextProvider>
  )

const typeText = (text: string) => {
  fireEvent.change(screen.getByRole("textbox"), { target: { value: text } })
  act(() => {
    vi.advanceTimersByTime(1000)
  })
}

const pendingPrediction = () => {
  let resolvePrediction: (result: PredictionApiResult) => void = () => {}
  const result = new Promise<PredictionApiResult>(resolve => {
    resolvePrediction = resolve
  })
  mockedPredict.mockReturnValueOnce(result)
  return { resolvePrediction, result }
}

describe("Prediction loading state", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    mockedPredict.mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it("shows a loading indicator while a prediction is in flight", async () => {
    const { resolvePrediction } = pendingPrediction()
    renderApp()

    typeText("Jeg liker å lese bøker")

    expect(mockedPredict).toHaveBeenCalledTimes(1)
    expect(mockedPredict.mock.calls[0][0]).toBe("Jeg liker å lese bøker")
    expect(mockedPredict.mock.calls[0][1]).toBe("bayes")
    expect(screen.getByText("Gjetter...")).toBeTruthy()

    await act(async () => {
      resolvePrediction({
        text: "Jeg liker å lese bøker",
        classifier: "bayes",
        probability: { male: 0.4, female: 0.6 },
      })
      await Promise.resolve()
    })

    expect(screen.queryByText("Gjetter...")).toBeNull()
    expect(screen.getByText("kvinne")).toBeTruthy()
    expect(screen.getByText(/40%/)).toBeTruthy()
    expect(screen.getByText(/60%/)).toBeTruthy()
  })

  it("stops loading when the text is cleared while a prediction is in flight", () => {
    pendingPrediction()
    renderApp()

    typeText("Jeg liker å lese bøker")
    expect(screen.getByText("Gjetter...")).toBeTruthy()
    const signal = mockedPredict.mock.calls[0][2]
    expect(signal?.aborted).toBe(false)

    typeText("")

    expect(signal?.aborted).toBe(true)
    expect(screen.queryByText("Gjetter...")).toBeNull()
    expect(screen.getByText(/ingenting/)).toBeTruthy()
  })

  it("shows the too-long error instead of loading when the text becomes too long", () => {
    pendingPrediction()
    renderApp()

    typeText("Jeg liker å lese bøker")
    expect(screen.getByText("Gjetter...")).toBeTruthy()

    typeText("a".repeat(10001))

    expect(screen.queryByText("Gjetter...")).toBeNull()
    expect(
      screen.getByText("Teksten er for lang. Prøv med en mindre tekst")
    ).toBeTruthy()
  })
})
