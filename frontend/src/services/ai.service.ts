import { useAuthStore } from '@/store/authStore'
import { useComparisonStore } from '@/store/comparisonStore'
import { EstimateItem } from '@/store/estimateStore'
import { mockEstimateTemplates } from '@/data/mockData'

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const aiService = {
  /**
   * Simulates generating structured estimate line items based on user prompt descriptions.
   */
  async generateEstimateItems(prompt: string): Promise<EstimateItem[]> {
    await delay(1500) // Simulates generative AI latency
    
    const normalizedPrompt = prompt.toLowerCase()
    
    // Custom match templates based on user query
    if (normalizedPrompt.includes('kitchen') || normalizedPrompt.includes('cook') || normalizedPrompt.includes('modular')) {
      const template = mockEstimateTemplates.find(t => t.id === 'tpl-modular-kitchen')
      if (template) {
        return template.items.map((item, idx) => ({
          id: `ai-item-${idx}`,
          item: item.item,
          description: item.description,
          qty: item.qty,
          unit: item.unit,
          unitPrice: item.unitPrice,
          discount: item.discount || 0,
          tax: item.tax,
        }))
      }
    }

    if (normalizedPrompt.includes('cable') || normalizedPrompt.includes('lan') || normalizedPrompt.includes('network') || normalizedPrompt.includes('office')) {
      const template = mockEstimateTemplates.find(t => t.id === 'tpl-office-cabling')
      if (template) {
        return template.items.map((item, idx) => ({
          id: `ai-item-${idx}`,
          item: item.item,
          description: item.description,
          qty: item.qty,
          unit: item.unit,
          unitPrice: item.unitPrice,
          discount: item.discount || 0,
          tax: item.tax,
        }))
      }
    }

    // Default fallback estimate generation
    return [
      {
        id: 'ai-gen-1',
        item: 'AI Standard Raw Materials',
        description: `Premium materials sourced for layout matching: "${prompt}"`,
        qty: 10,
        unit: 'Units',
        unitPrice: 4500,
        discount: 250,
        tax: 18,
      },
      {
        id: 'ai-gen-2',
        item: 'AI Certified Installation Labor',
        description: 'Professional engineering setup and structural verification alignment.',
        qty: 1,
        unit: 'Job',
        unitPrice: 15000,
        discount: 0,
        tax: 18,
      }
    ]
  },

  /**
   * Simulates a streaming response for AI Chat regarding estimate details.
   */
  async chatWithEstimate(comparisonId: string, message: string): Promise<string> {
    await delay(1200) // Simulates thinking latency
    
    const msg = message.toLowerCase()
    
    if (msg.includes('why') && (msg.includes('c') || msg.includes('better') || msg.includes('woodcraft'))) {
      return `**Company C (Woodcraft Solutions)** stands out as the **Best Overall Value** due to a combination of factors:

1. **Lowest Fully Loaded Cost**: At **₹1,96,200** (inclusive of GST and installation), it is the most affordable options compared to Company A (₹2,18,500) and Company B (₹2,07,800).
2. **Superior Core Material**: Company C uses **BWP Grade Waterproof Plywood** for cabinet structures, which is highly moisture-resistant, whereas Company A uses standard Commercial MR Grade Ply (susceptible to bloating).
3. **Hardware Grade**: Includes premium **Blum Tandembox soft-close drawer slides** valued at ₹9,500/set. Company A relies on unbranded local runners.
4. **Comprehensive Warranty**: Company C provides a **5-year full warranty** covering both carpentry and slider accessories, whereas Company A only provides 2 years.`
    }

    if (msg.includes('cheapest') || msg.includes('lowest') || msg.includes('price')) {
      return `The cheapest option is **Company C (Woodcraft Solutions)** with a total final price of **₹1,96,200**. 

Here is the quick final cost breakdown:
* **Company C**: ₹1,96,200 (Inclusive of installation)
* **Company B**: ₹2,07,800 (Installation excluded)
* **Company A**: ₹2,18,500 (Installation excluded - hidden cost of ₹12,000 detected)
* **Company D**: ₹2,32,000 (Inclusive of installation)`
    }

    if (msg.includes('warranty') || msg.includes('guarantee')) {
      return `Warranty coverage varies significantly between vendors:

* **Company C (Woodcraft Solutions)**: **5 Years Comprehensive** (Best coverage for cabinet structure and hinges).
* **Company A**: 2 Years Manufacturer warranty.
* **Company B**: 3 Years Limited warranty.
* **Company D**: 10 Years (but limited *only* to the core plywood sheets against borers, excluding rollers and hinges).`
    }

    if (msg.includes('hidden') || msg.includes('costs') || msg.includes('missing')) {
      return `Our AI analysis detected **₹15,500 in hidden costs** in **Company A (Apex Interiors)**:
1. **Installation Labor (₹12,000)**: Omitted from the quote sheets, leaving a footnote indicating "assembly on client scope".
2. **Edge Profile Molding (₹3,500)**: Granite polishing and sink under-cut work labor was excluded.

For **Company B (HomeStyle Decor)**, we detected **₹4,500 in logistics overages** since their terms exclude carrying materials up stairs above the 3rd floor.`
    }

    if (msg.includes('ask') || msg.includes('negotiate') || msg.includes('questions')) {
      return `Here are the top questions you should ask each vendor before signing:

1. **To Company A (Apex Interiors)**: 
   * "Can you include installation labor and transit mapping in the master contract? I see installation is omitted."
   * "Can we upgrade the cabinet structure to BWP Grade waterproof plywood? BWR or commercial ply won't last long in wet kitchen areas."
2. **To Company B (HomeStyle Decor)**:
   * "Can we reduce the advance payment terms? 70% advance is high. Can we do 50/40/10 instead?"
3. **To Company C (Woodcraft Solutions - Preferred)**:
   * "Your quote is competitive. Can we lock in the delivery date at 25 days with a delay penalty clause in the contract?"`
    }

    // Generic intelligent response fallback
    return `Based on our AI model review of this comparison, you have **4 estimates** under evaluation. The overall data points to **Company C** as the most optimized choice, saving you **₹22,300** with high confidence. 

Please let me know if you want detailed information about the specifications, hidden installation scopes, or warranty clauses!`
  },

  /**
   * Calls Python ML Engine to predict price benchmarks and confidence range.
   */
  async predictPrice(description: string, category = 'General', unit = 'NOS', quantity = 1) {
    const api = (await import('@/utils/api')).api
    return api.post<any>('/ai/predict-price', {
      item_description: description,
      category,
      unit,
      quantity
    })
  },

  /**
   * Submits human-in-the-loop corrections to self-learning pipeline.
   */
  async submitFeedback(payload: {
    source_item_id: string;
    raw_description: string;
    user_corrected_description: string;
    user_corrected_category: string;
    user_corrected_unit: string;
    user_corrected_rate: number;
    is_confirmed_match?: boolean;
  }) {
    const api = (await import('@/utils/api')).api
    return api.post<any>('/ai/feedback', payload)
  },

  /**
   * Fetches ML Model metrics & training statistics.
   */
  async getMetrics() {
    const api = (await import('@/utils/api')).api
    return api.get<any>('/ai/metrics')
  }
}

export default aiService;
