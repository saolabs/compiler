<?php

declare(strict_types=1);

namespace Saola\Compiler\Tests\Unit;

use PHPUnit\Framework\TestCase;
use Saola\Compiler\CompileException;
use Saola\Compiler\CompileOptions;
use Saola\Compiler\SaolaCompiler;

/** `viewFormat: descriptor` — chỉ đổi VỎ của JS; Blade và marker id không đổi. */
final class ViewFormatDescriptorTest extends TestCase
{
    private const SOURCE = "<script setup>\nconst [n, setN] = useState(0)\n</script>\n<div>{{ n }}</div>\n";

    private function compile(string $format): \Saola\Compiler\CompileResult
    {
        return (new SaolaCompiler())->compile(self::SOURCE, new CompileOptions(viewPath: 'web.counter', viewFormat: $format));
    }

    public function test_descriptor_khong_import_runtime_va_khong_extends(): void
    {
        $js = $this->compile('descriptor')->js;

        $this->assertDoesNotMatchRegularExpression('/^import /m', $js);
        $this->assertStringNotContainsString('@saolabs/client', $js);
        $this->assertDoesNotMatchRegularExpression('/\bextends\b/', $js);
        $this->assertStringContainsString('export default {', $js);
        $this->assertStringContainsString('setup(__ctx)', $js);
    }

    public function test_blade_giong_het_dang_class(): void
    {
        $this->assertSame($this->compile('class')->blade, $this->compile('descriptor')->blade);
    }

    public function test_mac_dinh_van_la_class(): void
    {
        $js = (new SaolaCompiler())->compile(self::SOURCE, new CompileOptions(viewPath: 'web.counter'))->js;

        $this->assertStringContainsString("from '@saolabs/client'", $js);
        $this->assertStringContainsString('extends ViewController', $js);
    }

    public function test_viewformat_la_bi_tu_choi(): void
    {
        $this->expectException(CompileException::class);
        $this->compile('abc');
    }

    public function test_cli_va_fromarray_nhan_view_format(): void
    {
        $this->assertSame('descriptor', CompileOptions::fromArray(['view-format' => 'Descriptor'])->viewFormat);
    }
}
