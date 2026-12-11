import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import VoiceCommander from '@/components/VoiceCommander.vue'
import App from '@/App.vue'
import { FakeRecognition } from '../helpers/FakeRecognition'

function mountComponent() {
  const vuetify = createVuetify({ components, directives })
  return mount(App, { attachTo: document.body, global: { plugins: [vuetify] } })
}

describe('VoiceCommander', () => {
  beforeEach(() => {
    // Substituïm l'API del navegador pel nostre doble
    vi.stubGlobal('webkitSpeechRecognition', FakeRecognition)
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("mostra l'estat inicial", () => {
    const wrapper = mountComponent()
    expect(wrapper.get('[data-testid="status"]').text()).toBe('En espera')
    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
  })

  it('en prémer "Escolta" es posa a escoltar i desactiva el botó', async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    expect(FakeRecognition.last.started).toBe(true)
    expect(wrapper.get('[data-testid="status"]').text()).toBe('Escoltant...')
    expect(wrapper.get('[data-testid="listen-btn"]').attributes('disabled')).toBeDefined()
  })

  it('mostra el text intermig mentre parlem', async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('salu', { isFinal: false })
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="interim"]').text()).toBe('Detectant: salu')
  })

  it('respon a la comanda "saluda"', async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('Saluda')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="ui-message"]').text()).toContain('Hola!')
    expect(wrapper.get('[data-testid="card"]').classes()).toContain('text-success')
  })

  it("mostra l'error si el micròfon no detecta veu", async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.fail('no-speech')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="error"]').text()).toContain('no-speech')
  })

  it('esborra el text i torna a l\'estat inicial en la comanda "esborra"', async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('Saluda')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="ui-message"]').text()).toContain('Hola!')

    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('esborra')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
  })

  it('canvia el tema a fosc i clar amb les comandes corresponents', async () => {
    const wrapper = mountComponent()
    const app = wrapper.get('.v-application')

    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('mode fosc')
    await wrapper.vm.$nextTick()
    expect(app.classes()).toContain('v-theme--dark')

    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('mode clar')
    await wrapper.vm.$nextTick()
    expect(app.classes()).toContain('v-theme--light')
  })

  it('mostra un missatge d\'error si la comanda no es reconeix', async () => {
    const wrapper = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('fes un cafè')
    await wrapper.vm.$nextTick()

    const snackbar = document.querySelector('[data-testid="error-snackbar"]')
    expect(snackbar).not.toBeNull()
    expect(snackbar.textContent).toContain('fes un cafè')
  })
})