import "wpapi"

declare module "wpapi" {
  interface WPRequest {
    /**
     * Get OAuth2 token for authentication
     * @returns Promise<string> The OAuth2 access token
     */
    getOauth2Token(): Promise<string>
  }
}
