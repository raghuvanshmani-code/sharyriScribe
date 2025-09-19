'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export default function ProfileForm() {
  return (
      <Card className="bg-muted border-dashed">
          <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>
                  User profiles are available for logged-in users.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <Button disabled>Sign Up</Button>
          </CardContent>
      </Card>
  )
}
