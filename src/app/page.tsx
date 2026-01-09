import { AnimateIn, fadeInUp } from "@/components/animate";
import { ItemAddSection } from "@/components/item-add-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  return (
    <main className='flex items-center justify-center h-screen bg-black w-full'>
      <AnimateIn
        variants={fadeInUp}
        className='w-full flex items-center justify-center'
      >
        <section className='w-11/12 bg-white rounded-lg p-6'>
          <Accordion
            type='single'
            collapsible
            defaultValue='item-1'
          >
            <AccordionItem value='item-1'>
              <AccordionTrigger className='flex items-center cursor-pointer text-base font-semibold pt-0 pb-0'>
                Primary Items
              </AccordionTrigger>
              <AccordionContent className='pb-0 mt-4'>
                <ItemAddSection />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </AnimateIn>
    </main>
  );
}
