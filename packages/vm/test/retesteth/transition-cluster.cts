import { fork } from 'child_process'
import { createServer } from 'http'
import { resolve } from 'path'

const program = resolve('test/retesteth/transition-child.cts')
const parameters: unknown = []
const options = {
  //stdio: ['pipe', 'pipe', 'pipe', 'ipc'],
  execArgv: ['--loader', 'tsx'],
}

const children: unknown = []

function getChild() {
  let index = -1
  for (let i = 0; i < children.length; i++) {
    if (children[i].active === false) {
      index = i
      break
    }
  }
  if (index === -1) {
    const child = fork(program, parameters, options)
    // eslint-disable-next-line no-console
    child.on('error', console.log)
    const newChild = {
      active: false,
      child,
    }
    children.push(newChild)
    return newChild
  }
  return children[index]
}

function runTest(message: unknown) {
  return new Promise((resolve) => {
    const childObject = getChild()

    childObject.active = true
    const child = childObject.child

    child.send(message)

    child.on('message', (_childMessage: unknown) => {
      childObject.active = false
      resolve(undefined)
    })
  })
}

const server = createServer((request: unknown, result: unknown) => {
  if (request.method === 'POST') {
    let message = ''
    request.on('data', (data: unknown) => {
      message += data.toString()
    })
    request.on('end', async () => {
      await runTest(message)
      result.end()
    })
  }
})
server.listen(3000)
// eslint-disable-next-line no-console
console.log('Transition cluster ready')
