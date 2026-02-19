import {
  CustomTransportStrategy,
  Server,
} from '@nestjs/microservices';

/**
 * Custom transporter: strategy as a class
 *
 * A custom transport is created by:
 * 1. Extending Server – gives you message handlers, serialization, and the
 *    send/handleEvent helpers.
 * 2. Implementing CustomTransportStrategy – requires listen() and close().
 *
 * Lifecycle:
 * - listen(callback) – called when the app starts (e.g. app.listen()).
 *   Start your broker/subscriptions here, then call callback() when ready.
 * - close() – called on app shutdown; clean up subscriptions/connections.
 *
 * Optional (from Server):
 * - on(event, callback) – only if you want users to register event listeners.
 * - unwrap<T>() – only if you want to expose the underlying native server.
 */
class GoogleCloudPubSubServer
  extends Server
  implements CustomTransportStrategy
{
  /**
   * Triggered when you run "app.listen()".
   * Start subscriptions/connections here, then call callback() when ready.
   */
  listen(callback: () => void) {
    callback();
  }

  /**
   * Triggered on application shutdown.
   * Clean up subscriptions, connections, etc.
   */
  close() {}

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to register event listeners. Most custom implementations
   * will not need this.
   */
  on(event: string, callback: Function) {
    throw new Error('Method not implemented.');
  }

  /**
   * You can ignore this method if you don't want transporter users
   * to be able to retrieve the underlying native server. Most custom implementations
   * will not need this.
   */
  unwrap<T = never>(): T {
    throw new Error('Method not implemented.');
  }
}

export { GoogleCloudPubSubServer };
