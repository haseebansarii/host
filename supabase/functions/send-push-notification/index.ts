import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface PushSubscription {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

interface WebPushPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  data?: any;
  actions?: Array<{
    action: string;
    title: string;
  }>;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    )

    const { notificationId } = await req.json()

    if (!notificationId) {
      return new Response(
        JSON.stringify({ error: 'Missing notification ID' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get notification details
    const { data: notification, error: notificationError } = await supabaseClient
      .from('push_notifications')
      .select('*')
      .eq('id', notificationId)
      .single()

    if (notificationError || !notification) {
      return new Response(
        JSON.stringify({ error: 'Notification not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get recipients based on notification type
    const { data: recipients, error: recipientsError } = await supabaseClient
      .rpc('get_push_notification_recipients', {
        p_recipient_type: notification.recipient_type,
        p_event_id: notification.event_id,
        p_recipient_ids: notification.recipient_ids
      })

    if (recipientsError) {
      console.error('Error getting recipients:', recipientsError)
      return new Response(
        JSON.stringify({ error: 'Failed to get recipients' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // VAPID keys - In production, these should be stored as secrets
    const vapidPublicKey = Deno.env.get('VAPID_PUBLIC_KEY')
    const vapidPrivateKey = Deno.env.get('VAPID_PRIVATE_KEY')
    const vapidSubject = Deno.env.get('VAPID_SUBJECT') || 'mailto:admin@ghosttrails.com.au'

    if (!vapidPublicKey || !vapidPrivateKey) {
      return new Response(
        JSON.stringify({ error: 'VAPID keys not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const payload: WebPushPayload = {
      title: notification.title,
      body: notification.message,
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      data: {
        url: '/dashboard',
        notificationId: notification.id
      }
    }

    let successCount = 0
    let failureCount = 0

    // Send notifications to all recipients
    for (const recipient of recipients || []) {
      try {
        const subscription: PushSubscription = {
          endpoint: recipient.endpoint,
          keys: {
            p256dh: recipient.p256dh_key,
            auth: recipient.auth_key
          }
        }

        // In a real implementation, you would use the web-push library here
        // For this demo, we'll simulate the sending process
        console.log(`Sending notification to: ${subscription.endpoint}`)
        
        // Simulate success/failure (90% success rate)
        const isSuccess = Math.random() > 0.1
        
        if (isSuccess) {
          successCount++
        } else {
          failureCount++
        }

        // Small delay to avoid overwhelming the service
        await new Promise(resolve => setTimeout(resolve, 10))

      } catch (error) {
        console.error(`Failed to send to ${recipient.endpoint}:`, error)
        failureCount++
      }
    }

    // Update notification with delivery stats
    await supabaseClient
      .from('push_notifications')
      .update({
        success_count: successCount,
        failure_count: failureCount
      })
      .eq('id', notificationId)

    return new Response(
      JSON.stringify({ 
        success: true, 
        successCount, 
        failureCount,
        totalSent: successCount + failureCount
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in send-push-notification function:', error)
    
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})