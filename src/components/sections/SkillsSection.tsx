import { testimonials } from '@/lib/skills'
import { TestimonialCard } from '../ui/testimonial-card'


export function SkillsSection() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-4 w-[100%] mx-auto lg:gap-x-10 md:gap-8">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={i} {...testimonial} />
          ))}
        </div>
      </div>
    </div>
  )
}
