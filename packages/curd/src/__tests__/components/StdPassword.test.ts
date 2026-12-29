import { fireEvent, render } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'
import StdPassword from '../../components/form/StdPassword.vue'

const i18n = createI18n({ legacy: false, locale: 'zh-CN' })

function setup(props: Record<string, unknown> = {}) {
  const { container, emitted } = render(StdPassword, {
    props: { value: '', props },
    global: {
      plugins: [i18n],
    },
  })
  return {
    input: () => container.querySelector('input')!,
    generate: async () => {
      await fireEvent.click(container.querySelector('button')!)
      return (emitted()['update:value'].at(-1) as string[])[0]
    },
  }
}

describe('stdPassword', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('默认不限制长度，长密码不会被截断', () => {
    expect(setup().input().hasAttribute('maxlength')).toBe(false)
  })

  it('使用配置的 maxlength，显示明文后同样生效', async () => {
    const { input, generate } = setup({ generate: true, maxlength: 72 })
    expect(input().getAttribute('maxlength')).toBe('72')
    await generate()
    expect(input().type).toBe('text')
    expect(input().getAttribute('maxlength')).toBe('72')
  })

  it.each([
    [undefined, 20],
    [72, 20],
    [8, 8],
  ])('maxlength 为 %s 时生成 %i 位密码', async (maxlength, length) => {
    expect(await setup({ generate: true, maxlength }).generate()).toHaveLength(length)
  })

  it('用密码学安全的随机数生成，且每次不同', async () => {
    const random = vi.spyOn(Math, 'random')
    const { generate } = setup({ generate: true })
    const first = await generate()
    expect(await generate()).not.toBe(first)
    expect(random).not.toHaveBeenCalled()
  })
})
