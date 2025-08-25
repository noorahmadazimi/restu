import React from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card'

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Visit & Contact</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">123 Flavor Street, Downtown, Your City</p>
          <p className="text-slate-600 dark:text-slate-300">Open daily: 11:00 - 23:00</p>
          <div className="mt-6 space-y-2 text-slate-700 dark:text-slate-300">
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Email:</strong> hello@restu.example</p>
          </div>
          <div className="mt-6">
            <Button id="reservation" className="shadow-soft">Reserve a Table</Button>
          </div>
        </div>
        <Card asChild>
          <form className="shadow-soft">
            <CardHeader>
              <CardTitle>Contact us</CardTitle>
              <CardDescription>Send us a message and we’ll get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                  <Input placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <Input type="email" placeholder="you@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                  <Textarea rows={4} placeholder="Tell us about your event..." />
                </div>
              </div>
              <Button type="button" variant="dark" className="mt-4">Send</Button>
            </CardContent>
          </form>
        </Card>
      </div>
    </section>
  )
}
