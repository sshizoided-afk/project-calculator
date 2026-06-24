const calculator = document.querySelector('.calculator')
const keys = calculator.querySelector('.calculator__keys')
const display = calculator.querySelector('.calculator__display')

const calculate = (a, operator, b) => {
  const x = parseFloat(a)
  const y = parseFloat(b)
  if (operator === 'add') return x + y
  if (operator === 'subtract') return x - y
  if (operator === 'multiply') return x * y
  if (operator === 'divide') return x / y
}

const isOperatorAction = (action) =>
  action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide'

const actionToSymbol = {
  add: '+',
  subtract: '-',
  multiply: '×',
  divide: '÷',
}

const clearButton = calculator.querySelector('[data-action="clear"]')
if (clearButton) clearButton.textContent = 'AC'

keys.addEventListener('click', (e) => {
  if (!e.target.matches('button')) return

  const key = e.target
  const action = key.dataset.action
  const keyContent = key.textContent.trim()

  const displayed = display.textContent.trim()
  const previousKeyType = calculator.dataset.previousKeyType

  if (!action) {
    if (previousKeyType === 'calculate' || previousKeyType === 'clear') {
      display.textContent = keyContent
    } else {
      display.textContent = displayed === '0' ? keyContent : displayed + keyContent
    }
    calculator.dataset.previousKeyType = 'number'
    return
  }

  if (action === 'decimal') {
    const s = display.textContent
    const lastNumberMatch = s.match(/(\d+(\.\d*)?|\.\d*)$/)
    const lastNumber = lastNumberMatch ? lastNumberMatch[0] : ''

    if (!lastNumber.includes('.')) {
      if (!lastNumber || /[+\-×÷]\s*$/.test(s)) display.textContent = s + '0.'
      else display.textContent = s + '.'
    }

    calculator.dataset.previousKeyType = 'decimal'
    return
  }

  if (action === 'clear') {
    display.textContent = '0'
    calculator.dataset.expression = ''
    calculator.dataset.firstValue = ''
    calculator.dataset.operator = ''
    calculator.dataset.modValue = ''
    calculator.dataset.previousKeyType = 'clear'
    if (clearButton) clearButton.textContent = 'AC'
    return
  }

  if (isOperatorAction(action)) {
    const symbol = actionToSymbol[action]

    if (displayed === '' || displayed === '0' || previousKeyType === 'operator') {
      display.textContent = displayed.replace(/[+\-×÷]\s*$/, '') + symbol
    } else {
      display.textContent = (displayed === '0' ? '' : displayed) + symbol
    }

    calculator.dataset.previousKeyType = 'operator'
    calculator.dataset.operator = action
    return
  }

  if (action === 'calculate') {
    const expr = display.textContent

    if (!expr || expr === '0' || /[+\-×÷]\s*$/.test(expr)) {
      calculator.dataset.previousKeyType = 'calculate'
      return
    }

    const safeExpr = expr.replace(/×/g, '*').replace(/÷/g, '/')
    if (!/^[0-9+\-*/. ]+$/.test(safeExpr)) {
      display.textContent = '0'
      calculator.dataset.previousKeyType = 'calculate'
      return
    }

    let result = 0
    try {
      result = eval(safeExpr)
    } catch {
      result = 0
    }

    display.textContent = String(result)
    calculator.dataset.previousKeyType = 'calculate'
    return
  }
})
