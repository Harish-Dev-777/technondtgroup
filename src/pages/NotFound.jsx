import React from 'react'
import Container from '../components/ui/Container'

const NotFound = () => {
  return (
    <main className="pt-32 pb-20">
      <Container>
        <h1 className="text-4xl font-heading mb-8">404 - Not Found</h1>
        <div>The page you are looking for does not exist.</div>
      </Container>
    </main>
  )
}

export default NotFound