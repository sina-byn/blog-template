import { Bot } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';

export function AIContentLabel() {
  return (
    <Alert className='mt-8'>
      <Bot className='text-primary shrink-0' />
      <AlertTitle className='capitalize'>
        <Badge>تولید شده توسط هوش مصنوعی</Badge>
      </AlertTitle>
      <AlertDescription className='not-prose mt-4'>
        <p className='text-sm text-muted-foreground'>
          محتوای این پست توسط مدل‌های هوش مصنوعی تولید شده است و ممکن است شامل
          خطا باشد.
        </p>
        <p className='text-xs text-muted-foreground/80 mt-1'>
          مسئولیت صحت اطلاعات، تحلیل‌ها و نتایج استفاده از این محتوا بر عهده
          کاربر است.
        </p>
      </AlertDescription>
    </Alert>
  );
}
