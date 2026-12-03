<script setup lang="ts">
import type { FormError } from '@nuxt/ui'

const props = defineProps<{ to: string }>()

const state = reactive({ naam: '', telefoon: '', email: '', onderwerp: '', bericht: '' })

// ponytail: hand-written rules (Nuxt UI UForm + validate fn), no schema library for five fields
function validate(s: Partial<typeof state>): FormError[] {
  const errors: FormError[] = []
  if (!s.naam?.trim()) errors.push({ name: 'naam', message: 'Vul je naam in' })
  if (!s.telefoon?.trim()) errors.push({ name: 'telefoon', message: 'Vul je telefoonnummer in' })
  if (!s.email?.trim()) errors.push({ name: 'email', message: 'Vul je e-mailadres in' })
  else if (!/^\S+@\S+\.\S+$/.test(s.email)) errors.push({ name: 'email', message: 'Vul een geldig e-mailadres in' })
  if (!s.bericht?.trim()) errors.push({ name: 'bericht', message: 'Vul je bericht in' })
  return errors
}

// ponytail: no mail backend yet; the form opens the visitor's mail app with the message filled in.
// Upgrade path: a server route (server/api/contact.post.ts) that sends via SMTP / a mail API.
function send() {
  const { naam, telefoon, email, onderwerp, bericht } = state
  const body = `${bericht}\n\n${naam}\nTelefoon: ${telefoon}\nE-mail: ${email}`
  window.location.href = `mailto:${props.to}?subject=${encodeURIComponent(onderwerp || `Contactformulier: ${naam}`)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <UForm
    :state="state"
    :validate="validate"
    :validate-on="['blur']"
    class="space-y-4"
    @submit="send"
  >
    <UFormField
      label="Naam"
      name="naam"
      required
    >
      <UInput
        v-model="state.naam"
        autocomplete="name"
        size="lg"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Telefoon"
      name="telefoon"
      required
    >
      <UInput
        v-model="state.telefoon"
        type="tel"
        autocomplete="tel"
        size="lg"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="E-mail"
      name="email"
      required
    >
      <UInput
        v-model="state.email"
        type="email"
        autocomplete="email"
        size="lg"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Onderwerp"
      name="onderwerp"
    >
      <UInput
        v-model="state.onderwerp"
        size="lg"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Bericht"
      name="bericht"
      required
    >
      <UTextarea
        v-model="state.bericht"
        :rows="5"
        autoresize
        size="lg"
        class="w-full"
      />
    </UFormField>
    <UButton
      type="submit"
      label="Verzenden"
      size="lg"
      block
      class="rounded-full"
    />
  </UForm>
</template>
