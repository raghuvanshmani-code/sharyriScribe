import { AppLayout } from '@/components/shared/app-layout';
import ShayariGenerator from '@/components/shayari/shayari-generator';

export default function NewShayariPage() {
  return (
    <AppLayout>
       <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight font-headline">New Shayari</h2>
        </div>
        <ShayariGenerator />
      </div>
    </AppLayout>
  );
}
