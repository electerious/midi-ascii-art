const ANSI_ESCAPE = '\u{1B}'

/**
 * Hide the terminal cursor.
 */
export const hideCursor = () => {
  process.stdout.write(`${ANSI_ESCAPE}[?25l`)
}

/**
 * Show the terminal cursor.
 */
export const showCursor = () => {
  process.stdout.write(`${ANSI_ESCAPE}[?25h`)
}
