import * as React from "react"
import axios from "axios"

export interface Slide {
  id: number
  title: string
  created_at: string
  prompt: string
  short_description: string
  content: string
  image_url: string
}

export function useSlides() {
  const [slide, setSlide] = React.useState<Slide[]>([])
  const [loading, setLoading] = React.useState<boolean>(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    setLoading(true)
    axios
      .get("https://alkyetest-738240239910.us-central1.run.app/myapp/list/")
      .then((res) => {
        setSlide(res.data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])
  return { slide, loading, error }
}
